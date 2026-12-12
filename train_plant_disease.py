"""Train a local PlantVillage classifier for ArogyaKrishi."""

from pathlib import Path
import random

import numpy as np
import torch
from PIL import Image
from torch import nn
from torch.utils.data import DataLoader, Dataset

from utils.plant_disease_model import PlantDiseaseNet

ROOT = Path(__file__).resolve().parent
DATASET = ROOT / "datasett" / "PlantVillage"
OUTPUT = ROOT / "model" / "plant_disease_model.pt"
IMAGE_SIZE = 224
BATCH_SIZE = 64
EPOCHS = 3
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}


def normalize_label(folder_name):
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


class LeafDataset(Dataset):
    def __init__(self, samples):
        self.samples = samples

    def __len__(self):
        return len(self.samples)

    def __getitem__(self, index):
        path, label = self.samples[index]
        image = Image.open(path).convert("RGB").resize((IMAGE_SIZE, IMAGE_SIZE))
        array = np.asarray(image, dtype=np.float32) / 255.0
        return torch.from_numpy(array.transpose(2, 0, 1)), label


def collect_samples():
    folders = sorted(
        path for path in DATASET.iterdir()
        if path.is_dir() and any(path.iterdir())
    )
    labels = [normalize_label(path.name) for path in folders]
    samples = []
    for label_index, folder in enumerate(folders):
        images = [
            path for path in folder.iterdir()
            if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS
        ]
        random.Random(42).shuffle(images)
        samples.extend((path, label_index) for path in images)
    random.Random(42).shuffle(samples)
    split = int(len(samples) * 0.8)
    return labels, samples[:split], samples[split:]


def main():
    random.seed(42)
    torch.manual_seed(42)
    labels, train_samples, valid_samples = collect_samples()
    train_loader = DataLoader(LeafDataset(train_samples), batch_size=BATCH_SIZE, shuffle=True, num_workers=0)
    valid_loader = DataLoader(LeafDataset(valid_samples), batch_size=BATCH_SIZE, shuffle=False, num_workers=0)
    model = PlantDiseaseNet(len(labels))
    optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)
    criterion = nn.CrossEntropyLoss()
    best_accuracy = 0.0

    print(f"Classes: {len(labels)}; train: {len(train_samples)}; validation: {len(valid_samples)}")
    for epoch in range(EPOCHS):
        model.train()
        running_loss = 0.0
        for step, (images, targets) in enumerate(train_loader, start=1):
            optimizer.zero_grad()
            loss = criterion(model(images), targets)
            loss.backward()
            optimizer.step()
            running_loss += loss.item()
            if step % 25 == 0:
                print(f"epoch {epoch + 1}/{EPOCHS}, step {step}, loss {running_loss / 25:.4f}")
                running_loss = 0.0

        model.eval()
        correct = total = 0
        with torch.inference_mode():
            for images, targets in valid_loader:
                predictions = model(images).argmax(dim=1)
                correct += int((predictions == targets).sum())
                total += targets.numel()
        accuracy = correct / total
        print(f"epoch {epoch + 1}/{EPOCHS}, validation accuracy {accuracy:.4f}")
        if accuracy >= best_accuracy:
            best_accuracy = accuracy
            OUTPUT.parent.mkdir(parents=True, exist_ok=True)
            torch.save({"state_dict": model.state_dict(), "labels": labels}, OUTPUT)

    print(f"Saved {OUTPUT} with validation accuracy {best_accuracy:.4f}")


if __name__ == "__main__":
    main()