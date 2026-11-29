
from flask import Flask, jsonify
from flask_cors import CORS

from routes.auth import auth_bp
from routes.interviews import interview_bp
from routes.ai_interview import ai_interview_bp

app = Flask(__name__)

CORS(app)

# Register Authentication Routes
app.register_blueprint(auth_bp, url_prefix="/api")

# Register Existing Interview Routes
app.register_blueprint(
    interview_bp,
    url_prefix="/api/interviews"
)

# Register AI Interview Routes
app.register_blueprint(ai_interview_bp)

@app.route("/")
def home():
    return jsonify({
        "success": True,
        "message": "Welcome to InterviewAI Backend!"
    })


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True,
        use_reloader=False
    )
