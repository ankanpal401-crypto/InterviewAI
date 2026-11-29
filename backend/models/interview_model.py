
from datetime import datetime, timezone
from config import interviews_collection


def save_interview(user_id, role, category, questions, answers):
    interview = {
        "user_id": user_id,
        "role": role,
        "category": category,
        "questions": questions,
        "answers": answers,
        "total_questions": len(questions),
        "answered_questions": sum(
            1 for answer in answers
            if isinstance(answer, str) and answer.strip()
        ),
        "created_at": datetime.now(timezone.utc)
    }

    result = interviews_collection.insert_one(interview)

    return str(result.inserted_id)


def get_user_interviews(user_id):
    interviews = interviews_collection.find(
        {"user_id": user_id}
    ).sort("created_at", -1)

    result = []

    for interview in interviews:
        result.append({
            "id": str(interview["_id"]),
            "role": interview["role"],
            "category": interview["category"],
            "questions": interview["questions"],
            "answers": interview["answers"],
            "total_questions": interview["total_questions"],
            "answered_questions": interview["answered_questions"],
            "created_at": interview["created_at"].isoformat()
        })

    return result


def get_interview_by_id(interview_id, user_id):
    from bson import ObjectId
    from bson.errors import InvalidId

    try:
        object_id = ObjectId(interview_id)
    except (InvalidId, TypeError):
        return None

    interview = interviews_collection.find_one({
        "_id": object_id,
        "user_id": user_id
    })

    if not interview:
        return None

    return {
        "id": str(interview["_id"]),
        "role": interview["role"],
        "category": interview["category"],
        "questions": interview["questions"],
        "answers": interview["answers"],
        "total_questions": interview["total_questions"],
        "answered_questions": interview["answered_questions"],
        "created_at": interview["created_at"].isoformat()
    }
