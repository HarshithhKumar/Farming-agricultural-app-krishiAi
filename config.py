"""Application configuration.

All paths are resolved from the project directory so the application can be
started from any working directory.
"""
from pathlib import Path
import os
import secrets

BASE_DIR = Path(__file__).resolve().parent
UPLOAD_FOLDER = BASE_DIR / "uploads"
INSTANCE_FOLDER = BASE_DIR / "instance"
DATABASE_PATH = INSTANCE_FOLDER / "farmers_database.db"
FERTILIZER_DATA_PATH = BASE_DIR / "data" / "fertilizer.csv"

weather_api_key = os.getenv("OPEN_WEATHER_APIKEY", "")
# Generate a per-process development key instead of shipping a reusable secret.
SECRET_KEY = os.getenv("SECRET_KEY") or secrets.token_hex(32)
