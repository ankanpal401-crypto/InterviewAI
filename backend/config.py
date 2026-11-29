
import os
from pathlib import Path
from dotenv import load_dotenv
from pymongo import MongoClient

# Always load .env from the backend directory
BASE_DIR = Path(__file__).resolve().parent
ENV_FILE = BASE_DIR / ".env"

load_dotenv(ENV_FILE, override=True)

MONGO_URI = os.getenv("MONGO_URI")
JWT_SECRET = os.getenv("JWT_SECRET")

if not MONGO_URI:
    raise ValueError(f"MONGO_URI missing in {ENV_FILE}")

if not JWT_SECRET:
    raise ValueError("JWT_SECRET is missing from .env")

if "your_new_mongodb_connection_string" in MONGO_URI:
    raise ValueError("Replace the MongoDB placeholder in backend/.env")

client = MongoClient(
    MONGO_URI,
    serverSelectionTimeoutMS=10000
)

db = client["InterviewAI"]

users_collection = db["users"]
interviews_collection = db["interviews"]

# Test connection
client.admin.command("ping")

print("MongoDB connected successfully!")
