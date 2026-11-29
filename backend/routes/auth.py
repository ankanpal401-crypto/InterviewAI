
import jwt
import traceback

from datetime import datetime, timedelta, timezone
from flask import Blueprint, request, jsonify

from config import JWT_SECRET

from models.user_model import (
    find_user_by_email,
    find_user_by_id,
    create_user,
    verify_password
)

auth_bp = Blueprint("auth", __name__)


# =========================
# REGISTER API
# =========================

@auth_bp.route("/register", methods=["POST"])
def register():

    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not name or not email or not password:
        return jsonify({
            "success": False,
            "message": "All fields are required."
        }), 400

    if len(password) < 8:
        return jsonify({
            "success": False,
            "message": "Password must contain at least 8 characters."
        }), 400

    if len(password.encode("utf-8")) > 72:
        return jsonify({
            "success": False,
            "message": "Password is too long."
        }), 400

    try:

        existing_user = find_user_by_email(email)

        if existing_user:
            return jsonify({
                "success": False,
                "message": "Email already registered."
            }), 409

        user_id = create_user(name, email, password)

        return jsonify({
            "success": True,
            "message": "Registration successful!",
            "user_id": str(user_id)
        }), 201

    except Exception:

        print("\n========== REGISTRATION ERROR ==========")
        traceback.print_exc()
        print("========================================\n")

        return jsonify({
            "success": False,
            "message": "Registration failed. Please try again."
        }), 500


# =========================
# LOGIN API
# =========================

@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({
            "success": False,
            "message": "Email and password are required."
        }), 400

    try:

        user = find_user_by_email(email)

        if not user or not verify_password(
            password,
            user["password"]
        ):

            return jsonify({
                "success": False,
                "message": "Invalid email or password."
            }), 401

        token = jwt.encode(
            {
                "user_id": str(user["_id"]),
                "exp": datetime.now(timezone.utc)
                + timedelta(hours=24)
            },
            JWT_SECRET,
            algorithm="HS256"
        )

        return jsonify({
            "success": True,
            "message": "Login successful!",
            "token": token,
            "user": {
                "id": str(user["_id"]),
                "name": user["name"],
                "email": user["email"]
            }
        }), 200

    except Exception:

        print("\n========== LOGIN ERROR ==========")
        traceback.print_exc()
        print("=================================\n")

        return jsonify({
            "success": False,
            "message": "Login failed. Please try again."
        }), 500


# =========================
# GET CURRENT USER API
# =========================

@auth_bp.route("/me", methods=["GET"])
def get_current_user():

    auth_header = request.headers.get("Authorization", "")

    if not auth_header.startswith("Bearer "):
        return jsonify({
            "success": False,
            "message": "Authentication token is missing."
        }), 401

    token = auth_header.split(" ", 1)[1]

    try:

        payload = jwt.decode(
            token,
            JWT_SECRET,
            algorithms=["HS256"]
        )

        user_id = payload.get("user_id")

        if not user_id:
            return jsonify({
                "success": False,
                "message": "Invalid authentication token."
            }), 401

        user = find_user_by_id(user_id)

        if not user:
            return jsonify({
                "success": False,
                "message": "User not found."
            }), 404

        return jsonify({
            "success": True,
            "user": {
                "id": str(user["_id"]),
                "name": user["name"],
                "email": user["email"]
            }
        }), 200

    except jwt.ExpiredSignatureError:

        return jsonify({
            "success": False,
            "message": "Your session has expired. Please log in again."
        }), 401

    except jwt.InvalidTokenError:

        return jsonify({
            "success": False,
            "message": "Invalid authentication token."
        }), 401

    except Exception:

        print("\n========== CURRENT USER ERROR ==========")
        traceback.print_exc()
        print("========================================\n")

        return jsonify({
            "success": False,
            "message": "Unable to verify your account."
        }), 500
