
import bcrypt
from datetime import datetime, timezone
from bson import ObjectId

from config import users_collection


# =========================
# FIND USER BY EMAIL
# =========================

def find_user_by_email(email):
    return users_collection.find_one({
        "email": email
    })


# =========================
# FIND USER BY ID
# =========================

def find_user_by_id(user_id):
    try:
        return users_collection.find_one({
            "_id": ObjectId(user_id)
        })
    except Exception as error:
        print("Find user by ID error:", error)
        return None


# =========================
# CREATE NEW USER
# =========================

def create_user(name, email, password):

    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    user = {
        "name": name,
        "email": email,
        "password": hashed_password,
        "created_at": datetime.now(timezone.utc)
    }

    result = users_collection.insert_one(user)

    return str(result.inserted_id)


# =========================
# VERIFY PASSWORD
# =========================

def verify_password(password, hashed_password):

    return bcrypt.checkpw(
        password.encode("utf-8"),
        hashed_password.encode("utf-8")
    )
