"""Adapter for the Keras CNN trained from the attached PlantVillage notebook."""

from pathlib import Path

import numpy as np
import torch
from torch import nn
from PIL import Image


class KerasPlantDiseaseClassifier:
    """Expose a Keras image classifier through ArogyaKrishi's pipeline contract."""

    def __init__(self, model_path):
        try:
            import tensorflow as tf
        except ImportError as exc:
            raise RuntimeError("TensorFlow is required for the local plant disease model.") from exc

        self.model_path = Path(model_path)
        self.model = tf.keras.models.load_model(self.model_path, compile=False)
        self.labels = tuple(self._label_from_folder(name) for name in self._dataset_labels())
        output_count = int(self.model.output_shape[-1])
        if len(self.labels) != output_count:
            raise RuntimeError(
                f"Plant disease model outputs {output_count} classes, "
                f"but the dataset labels contain {len(self.labels)}."
            )

    @staticmethod
    def _label_from_folder(folder_name):
        replacements = {
            "Pepper__bell___": "Pepper,_bell___",
            "Tomato__Target_Spot": "Tomato___Target_Spot",
            "Tomato__Tomato_mosaic_virus": "Tomato___Tomato_mosaic_virus",
            "Tomato__Tomato_YellowLeaf__Curl_Virus": "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
            "Tomato_": "Tomato___",
        }
        for source, target in replacements.items():
            if folder_name.startswith(source):
                return target + folder_name[len(source):]
        return folder_name

    def _dataset_labels(self):
        dataset_path = self.model_path.parent.parent / "datasett" / "PlantVillage"
        if not dataset_path.is_dir():
            raise RuntimeError(f"PlantVillage dataset not found at {dataset_path}")
        return sorted(
            path.name
            for path in dataset_path.iterdir()
            if path.is_dir() and any(path.iterdir())
        )

    def __call__(self, image):
        image_array = np.asarray(
            image.convert("RGB").resize((224, 224)), dtype=np.float32
        ) / 255.0
        probabilities = np.asarray(self.model.predict(image_array[None, ...], verbose=0))[0]
        top_indices = np.argsort(probabilities)[::-1][:5]
        return [
            {"label": self.labels[index], "score": float(probabilities[index])}
            for index in top_indices
        ]


class PlantDiseaseNet(nn.Module):
    """Compact CNN matching the input and class contract of the attached notebook."""

    def __init__(self, class_count):
        super().__init__()
        self.features = nn.Sequential(
            nn.Conv2d(3, 32, 3, padding=1), nn.ReLU(),
            nn.Conv2d(32, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(),
            nn.Conv2d(64, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(64, 128, 3, padding=1), nn.ReLU(),
            nn.Conv2d(128, 128, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.AdaptiveAvgPool2d((1, 1)),
        )
        self.classifier = nn.Sequential(
            nn.Flatten(), nn.Linear(128, 128), nn.ReLU(), nn.Dropout(0.2),
            nn.Linear(128, class_count),
        )

    def forward(self, inputs):
        return self.classifier(self.features(inputs))


class TorchPlantDiseaseClassifier:
    """Load the locally trained PyTorch model produced by train_plant_disease.py."""

    def __init__(self, model_path):
        checkpoint = torch.load(model_path, map_location="cpu", weights_only=False)
        self.labels = tuple(checkpoint["labels"])
        self.model = PlantDiseaseNet(len(self.labels))
        self.model.load_state_dict(checkpoint["state_dict"])
        self.model.eval()

    def __call__(self, image):
        image_array = np.asarray(
            image.convert("RGB").resize((224, 224)), dtype=np.float32
        ) / 255.0
        tensor = torch.from_numpy(image_array.transpose(2, 0, 1)).unsqueeze(0)
        with torch.inference_mode():
            probabilities = torch.softmax(self.model(tensor), dim=1)[0]
        top_indices = torch.argsort(probabilities, descending=True)[:5].tolist()
        return [
            {"label": self.labels[index], "score": float(probabilities[index])}
            for index in top_indices
        ]

    def grad_cam(self, image, class_index):
        """Create a Grad-CAM overlay for the local convolutional model."""
        target_layer = self.model.features[11]
        activations = []

        def capture_activations(_module, _inputs, output):
            activations.append(output)
            output.retain_grad()

        hook = target_layer.register_forward_hook(capture_activations)
        try:
            image_array = np.asarray(
                image.convert("RGB").resize((224, 224)), dtype=np.float32
            ) / 255.0
            tensor = torch.from_numpy(image_array.transpose(2, 0, 1)).unsqueeze(0)
            self.model.zero_grad(set_to_none=True)
            logits = self.model(tensor)
            logits[0, class_index].backward()

            activation = activations[0].detach()[0]
            gradient = activations[0].grad.detach()[0]
            weights = gradient.mean(dim=(1, 2), keepdim=True)
            cam = torch.relu((weights * activation).sum(dim=0))
            cam -= cam.min()
            if float(cam.max()) > 0:
                cam /= cam.max()

            heatmap = np.asarray(
                Image.fromarray((cam.cpu().numpy() * 255).astype(np.uint8)).resize(
                    image.size, Image.Resampling.BILINEAR
                ),
                dtype=np.float32,
            ) / 255.0
            original = np.asarray(image.convert("RGB"), dtype=np.float32)
            heatmap_rgb = np.stack([
                np.full_like(heatmap, 255),
                255 * (1 - heatmap),
                255 * (1 - heatmap),
            ], axis=-1)
            overlay = (0.55 * original + 0.45 * heatmap_rgb).clip(0, 255)
            return Image.fromarray(overlay.astype(np.uint8), mode="RGB")
        finally:
            hook.remove()