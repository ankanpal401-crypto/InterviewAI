
from flask import Blueprint, request, jsonify, g

from utils.auth_middleware import token_required
from models.interview_model import (
    save_interview,
    get_user_interviews,
    get_interview_by_id
)

interview_bp = Blueprint("interviews", __name__)


# Save a completed interview
@interview_bp.route("/", methods=["POST"])
@token_required
def create_interview():
    data = request.get_json(silent=True) or {}

    role = data.get("role")
    category = data.get("category")
    questions = data.get("questions")
    answers = data.get("answers")

    if not isinstance(role, str) or not role.strip():
        return jsonify({
            "success": False,
            "message": "Job role is required."
        }), 400

    if not isinstance(category, str) or category not in ["Technical", "HR"]:
        return jsonify({
            "success": False,
            "message": "Invalid interview category."
        }), 400

    if not isinstance(questions, list) or not questions:
        return jsonify({
            "success": False,
            "message": "Interview questions are required."
        }), 400

    if not isinstance(answers, list) or len(answers) != len(questions):
        return jsonify({
            "success": False,
            "message": "Questions and answers must match."
        }), 400

    if len(questions) > 50:
        return jsonify({
            "success": False,
            "message": "Too many interview questions."
        }), 400

    if not all(
        isinstance(question, str) and question.strip()
        for question in questions
    ):
        return jsonify({
            "success": False,
            "message": "Invalid interview questions."
        }), 400

    if not all(isinstance(answer, str) for answer in answers):
        return jsonify({
            "success": False,
            "message": "Invalid interview answers."
        }), 400

    try:
        interview_id = save_interview(
            user_id=g.user_id,
            role=role.strip()[:100],
            category=category,
            questions=[q.strip() for q in questions],
            answers=answers
        )

        return jsonify({
            "success": True,
            "message": "Interview saved successfully.",
            "interview_id": interview_id
        }), 201

    except Exception:
        return jsonify({
            "success": False,
            "message": "Could not save interview."
        }), 500


# Get logged-in user's interview history
@interview_bp.route("/", methods=["GET"])
@token_required
def interview_history():
    try:
        interviews = get_user_interviews(g.user_id)

        return jsonify({
            "success": True,
            "interviews": interviews
        }), 200

    except Exception:
        return jsonify({
            "success": False,
            "message": "Could not retrieve interview history."
        }), 500


# Get one interview by ID
@interview_bp.route("/<interview_id>", methods=["GET"])
@token_required
def interview_details(interview_id):
    try:
        interview = get_interview_by_id(
            interview_id,
            g.user_id
        )

        if not interview:
            return jsonify({
                "success": False,
                "message": "Interview not found."
            }), 404

        return jsonify({
            "success": True,
            "interview": interview
        }), 200

    except Exception:
        return jsonify({
            "success": False,
            "message": "Could not retrieve interview."
        }), 500
