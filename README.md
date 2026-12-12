# KrishiAI

KrishiAI is a Flask web application for agricultural decision support. It combines image-based plant disease and soil classification with structured crop recommendations, fertilizer guidance, weather lookups, and an optional farm-focused chat assistant. The current templates retain the “Arogya Krishi” product label in parts of the interface.

> Predictions are advisory only. Confirm important crop, disease, and treatment decisions with local agricultural experts and product labels.

## Features

- **Crop recommendation:** accepts nitrogen, phosphorus, potassium, temperature, humidity, pH, and rainfall. Uses the included Random Forest model; a clearly separate rule-based fallback is used if that model is unavailable.
- **Soil image classification:** uses the included SoilNet Keras model to classify Alluvial, Black, Clay, or Red soil and show a short profile.
- **Plant disease identification:** prefers the included PyTorch checkpoint, returns ranked labels, and creates a Grad-CAM view where supported. If the local model is unavailable, the app may try a Hugging Face model; if that cannot load, it uses a simple image-colour heuristic. The heuristic is not a trained disease classifier.
- **Fertilizer and disease guidance:** provides rule-based recommendations and contextual weather notes.
- **Weather:** looks up a city using OpenWeatherMap when configured and falls back to Open-Meteo.
- **Farm assistant:** provides local rule-based answers by default and can use a configured OpenAI-compatible chat-completions endpoint.
- **Accounts and dashboard:** Flask sessions, bcrypt password hashing, and a local SQLite database store accounts and recent farm activities.
- **Language selection:** English, Hindi, Marathi, and Telugu are supported by the request-language setting.
- **Crop explanation:** shows Random Forest feature contributions, with SHAP used only when installed; it also searches a small set of counterfactual input changes.

## Technology and architecture

- Python, Flask, Flask-SQLAlchemy, and SQLite
- scikit-learn for tabular crop recommendations
- TensorFlow/Keras for soil classification
- PyTorch for the local plant disease classifier
- Pillow, NumPy, and pandas for image and tabular data handling
- HTML templates, CSS, and JavaScript for the web interface
- Optional OpenWeatherMap and OpenAI-compatible APIs

The browser submits form data or images to Flask routes in `app.py`. The route layer validates inputs, calls the relevant model or rule-based helper, records signed-in user activity in SQLite, and renders a result template or JSON response. Model paths are resolved relative to the project directory by `config.py` and `app.py`.

## Models and data

The following model files are included because the application uses them for local inference:

| File | Purpose |
| --- | --- |
| `model/RandomForest.pkl` | Structured crop recommendation |
| `model/SoilNet_93_86.h5` | Soil image classification |
| `model/plant_disease_model.pt` | Local plant disease classification and Grad-CAM |

The crop pickle was created with scikit-learn 1.9.1; that version is pinned in `requirements.txt` to avoid loading it with an incompatible estimator version. The model files are each below GitHub's 100 MB per-file limit and do not require Git LFS.

`data/Crop_recommendation.csv` and `data/fertilizer.csv` are included as project data. The app's crop route uses the serialized Random Forest, not the CSV, for inference.

The PlantVillage image dataset is **not** included. The local copy contains about 41,278 image files (652.8 MiB); it is for training and is not required for inference with the included PyTorch checkpoint. To train a replacement checkpoint with `train_plant_disease.py`, obtain a compatible dataset separately (for example, the [New Plant Diseases Dataset on Kaggle](https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset)) and place its class folders under `datasett/PlantVillage/`. The training script writes `model/plant_disease_model.pt`. The dataset is not stored in this repository; follow the dataset provider's terms when obtaining or redistributing it.

No verified application screenshot is currently included.

## Requirements

- Python 3.11 recommended
- Several GB of free disk space for the ML dependencies (PyTorch and TensorFlow)
- Internet access for package installation, live weather, optional remote model loading, or the optional chat API

## Run locally

From the project directory:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python app.py
```

On macOS/Linux, activate the environment with `source .venv/bin/activate` instead.

The app listens on `http://127.0.0.1:5001` by default. It creates the SQLite database under `instance/` and uploaded images under `uploads/` as needed.

### Environment variables

Copy `.env.example` to `.env`. All integrations are optional:

| Variable | Purpose |
| --- | --- |
| `SECRET_KEY` | Flask session signing key. Set a private random value for deployments; if omitted, a new development key is generated at startup. |
| `OPEN_WEATHER_APIKEY` | Optional OpenWeatherMap key. Open-Meteo is used as a fallback. |
| `LLM_API_KEY` | Optional bearer token for the chat-completions endpoint. |
| `LLM_API_URL` | Optional API endpoint; defaults to the OpenAI chat-completions URL. |
| `LLM_MODEL` | Optional model identifier; defaults to `gpt-4o-mini`. |
| `DISEASE_MODEL` | Optional Hugging Face image-classification model ID used only if the local disease checkpoints are absent. |
| `FLASK_HOST` | Bind address; defaults to `127.0.0.1`. Use `0.0.0.0` in a container. |
| `PORT` | Listening port; defaults to `5001`. |
| `FLASK_DEBUG` | Set to `true` only for local development. |

Never commit `.env` or real API credentials.

## Docker

Docker runs the app on port 5001 and persists the SQLite database, uploads, generated explanations, and Hugging Face cache in named volumes.

```powershell
Copy-Item .env.example .env
docker compose up --build
```

Open `http://localhost:5001`. The compose configuration does not create a separate database container; the app uses SQLite.

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/signup`, `/login`, `/logout`, `/dashboard` | Account and activity pages |
| `/crop-recommend`, `/crop-predict` | Crop recommendation form and prediction |
| `/soil-predict` | Soil image upload and result |
| `/disease-predict`, `/predict` | Plant disease upload and prediction |
| `/fertilizer`, `/fertilizer-predict` | Fertilizer guidance |
| `/api/weather?city=Hyderabad` | City weather JSON |
| `/api/chat` | Chat JSON endpoint (`POST`) |

## Project layout

```text
.
├── app.py
├── config.py
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── LICENSE
├── data/
│   ├── Crop_recommendation.csv
│   └── fertilizer.csv
├── model/
│   ├── RandomForest.pkl
│   ├── SoilNet_93_86.h5
│   └── plant_disease_model.pt
├── notebooks/                 # Model exploration notebooks
├── images/                    # Project and notebook image assets
├── static/                    # CSS, JavaScript, images, and translations
├── templates/                 # Flask/Jinja pages and result views
├── test_disease_weather.py
├── train_plant_disease.py
└── utils/                     # Disease, fertilizer, and model helpers
```

Runtime-only directories (`instance/`, `uploads/`, and `static/generated/`) are created as needed and ignored by Git. The optional PlantVillage training data belongs under `datasett/PlantVillage/` and is also ignored.

## Tests

Run the existing unittest suite:

```powershell
python -m unittest test_disease_weather -v
```

The city-weather endpoint test uses the live weather fallback and therefore needs network access.

## Limitations and future work

- Image predictions are model outputs, not diagnoses; field conditions, image quality, and supported classes affect results.
- The app is a prototype. Its SQLite storage and authentication setup are intended for local use, not a hardened multi-user production deployment.
- Weather and chat integrations depend on external services and network availability.
- PlantVillage training data is not bundled, and model accuracy claims are intentionally not made here.
- Useful next steps include deployment-focused security hardening, persistent database migrations, broader offline tests, model evaluation on field images, and accessible multilingual content review.
