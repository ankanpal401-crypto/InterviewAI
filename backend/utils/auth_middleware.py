
import jwt
from functools import wraps
from flask import request, jsonify, g

from config import JWT_SECRET


def token_required(func):
    @wraps(func)
    def wrapper(*args, **kwargs):

        auth_header = request.headers.get("Authorization")

        if not auth_header or not auth_header.startswith("Bearer "):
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

            g.user_id = user_id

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

        return func(*args, **kwargs)

    return wrapper
