import { useLocation, useNavigate, Link } from "react-router-dom";
import { useEffect, useRef, useState, useCallback } from "react";

import {
  BrainCircuit,
  Trophy,
  CheckCircle2,
  MessageSquare,
  Home,
  RotateCcw,
  Target,
  ArrowRight,
  ClipboardCheck,
  Sparkles,
  LoaderCircle,
  AlertCircle,
  Save,
  Clock,
  TrendingUp,
  FileText,
} from "lucide-react";

import "./InterviewResult.css";

function InterviewResult() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    answers = [],
    questions = [],
    role = "Software Engineer",
    category = "Technical",
  } = location.state || {};

  const [saveStatus, setSaveStatus] = useState("saving");
  const [saveMessage, setSaveMessage] = useState(
    "Saving your interview..."
  );

  const saveStarted = useRef(false);

  const answeredCount = answers.filter(
    (answer) =>
      typeof answer === "string" && answer.trim() !== ""
  ).length;

  const totalQuestions = questions.length;
  const unansweredCount = Math.max(
    totalQuestions - answeredCount,
    0
  );

  const completion = totalQuestions
    ? Math.round((answeredCount / totalQuestions) * 100)
    : 0;

  // Save interview to MongoDB
  const saveInterview = useCallback(async () => {
    if (saveStarted.current || totalQuestions === 0) {
      return;
    }

    saveStarted.current = true;
    setSaveStatus("saving");
    setSaveMessage("Saving your interview...");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error(
          "Please log in again to save your interview."
        );
      }

      const response = await fetch(
        "https://interviewai-bjup.onrender.com/api/interviews/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            role,
            category,
            questions,
            answers,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error(
            "Your session has expired. Please log in again."
          );
        }

        throw new Error(
          data.message || "Could not save your interview."
        );
      }

      setSaveStatus("success");
      setSaveMessage(
        "Your interview was saved successfully!"
      );
    } catch (error) {
      console.error("Interview saving error:", error);

      setSaveStatus("error");
      setSaveMessage(
        error.message || "Something went wrong while saving."
      );

      saveStarted.current = false;
    }
  }, [answers, category, questions, role, totalQuestions]);

  useEffect(() => {
    if (totalQuestions > 0) {
      saveInterview();
    }
  }, [saveInterview, totalQuestions]);

  return (
    <div className="result-page">

      {/* Background Effects */}
      <div className="result-glow result-glow-one"></div>
      <div className="result-glow result-glow-two"></div>

      {/* Navbar */}
      <header className="result-navbar">
        <div className="result-nav-inner">

          <Link to="/dashboard" className="result-logo">
            <div className="result-logo-icon">
              <BrainCircuit size={25} />
            </div>

            <span>
              Interview<span className="result-logo-highlight">AI</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="result-nav-button"
          >
            <Home size={17} />
            Dashboard
          </button>

        </div>
      </header>

      <main className="result-container">

        {/* Heading */}
        <section className="result-heading">

          <div className="result-trophy">
            <Trophy size={35} />
          </div>

          <div className="result-badge">
            <Sparkles size={14} />
            INTERVIEW COMPLETED
          </div>

          <h1>
            Great Job!
            <span> Session Completed</span>
          </h1>

          <p>
            You've completed your practice session. Review your
            performance and keep improving your interview skills.
          </p>

        </section>

        {/* Saving Status */}
        {totalQuestions > 0 && (
          <section className={`result-save-card ${saveStatus}`}>

            <div className="result-save-icon">
              {saveStatus === "saving" && (
                <LoaderCircle size={23} className="spin" />
              )}

              {saveStatus === "success" && (
                <CheckCircle2 size={23} />
              )}

              {saveStatus === "error" && (
                <AlertCircle size={23} />
              )}
            </div>

            <div className="result-save-content">
              <h3>
                {saveStatus === "saving" && "Saving Interview"}
                {saveStatus === "success" && "Interview Saved"}
                {saveStatus === "error" && "Saving Failed"}
              </h3>

              <p>{saveMessage}</p>
            </div>

            {saveStatus === "success" && (
              <Save size={21} className="result-save-check" />
            )}

            {saveStatus === "error" && (
              <button
                type="button"
                onClick={saveInterview}
                className="result-retry-save"
              >
                Try Again
              </button>
            )}

          </section>
        )}

        {/* Interview Overview */}
        <section className="result-overview">

          <div className="result-overview-info">
            <span className="result-section-label">
              INTERVIEW OVERVIEW
            </span>

            <h2>{role}</h2>

            <div className="result-meta">
              <span>{category} Interview</span>
              <span className="result-meta-dot"></span>
              <span>{totalQuestions} Questions</span>
            </div>

            <div className="result-overview-note">
              <CheckCircle2 size={17} />
              Your session summary is ready
            </div>
          </div>

          <div className="result-progress-circle">
            <div
              className="result-progress-ring"
              style={{
                "--progress": `${completion}%`,
              }}
            >
              <div className="result-progress-inner">
                <strong>{completion}%</strong>
                <span>Completed</span>
              </div>
            </div>
          </div>

        </section>

        {/* Statistics */}
        <section className="result-stats">

          <div className="result-stat-card">
            <div className="result-stat-top">
              <div className="result-stat-icon purple">
                <ClipboardCheck size={23} />
              </div>
              <FileText size={19} className="result-stat-decoration" />
            </div>

            <h3>{totalQuestions}</h3>
            <p>Total Questions</p>
          </div>

          <div className="result-stat-card">
            <div className="result-stat-top">
              <div className="result-stat-icon green">
                <CheckCircle2 size={23} />
              </div>
              <TrendingUp size={19} className="result-stat-decoration" />
            </div>

            <h3>{answeredCount}</h3>
            <p>Answered Questions</p>
          </div>

          <div className="result-stat-card">
            <div className="result-stat-top">
              <div className="result-stat-icon orange">
                <Target size={23} />
              </div>
              <Clock size={19} className="result-stat-decoration" />
            </div>

            <h3>{unansweredCount}</h3>
            <p>Unanswered Questions</p>
          </div>

        </section>

        {/* Completion Progress */}
        <section className="result-card">

          <div className="result-card-heading">
            <div>
              <h2>Interview Progress</h2>
              <p>Track your session completion</p>
            </div>

            <span className="result-percentage">
              {completion}%
            </span>
          </div>

          <div className="result-progress-track">
            <div
              className="result-progress-fill"
              style={{ width: `${completion}%` }}
            ></div>
          </div>

          <div className="result-progress-footer">
            <span>
              {answeredCount} of {totalQuestions} answered
            </span>

            <span>
              {unansweredCount} remaining
            </span>
          </div>

          <div className="result-progress-message">
            {unansweredCount === 0
              ? "Excellent! You answered every question in this session."
              : `You left ${unansweredCount} question(s) unanswered. Keep practicing!`}
          </div>

        </section>

        {/* Answer Review */}
        <section className="result-card result-review">

          <div className="result-review-heading">
            <div className="result-review-icon">
              <MessageSquare size={23} />
            </div>

            <div>
              <h2>Answer Review</h2>
              <p>Review all your responses from this session.</p>
            </div>
          </div>

          {totalQuestions === 0 ? (

            <div className="result-empty">
              <FileText size={35} />

              <h3>No interview answers found</h3>

              <p>
                Start a new interview to see your results here.
              </p>

              <button
                type="button"
                onClick={() => navigate("/interview")}
              >
                Start Interview
              </button>
            </div>

          ) : (

            <div className="result-answer-list">

              {questions.map((question, index) => {

                const userAnswer =
                  typeof answers[index] === "string"
                    ? answers[index].trim()
                    : "";

                return (
                  <article
                    key={index}
                    className="result-answer-item"
                  >

                    <div className="result-question-row">

                      <h3>
                        <span>Q{index + 1}.</span>
                        {question}
                      </h3>

                      {userAnswer ? (
                        <span className="result-answer-status answered">
                          <CheckCircle2 size={15} />
                          Answered
                        </span>
                      ) : (
                        <span className="result-answer-status unanswered">
                          Not answered
                        </span>
                      )}

                    </div>

                    <div className="result-answer-box">
                      <span>YOUR ANSWER</span>

                      <p>
                        {userAnswer || "No answer provided."}
                      </p>
                    </div>

                  </article>
                );
              })}

            </div>

          )}

        </section>

        {/* Action Buttons */}
        <section className="result-actions">

          <button
            type="button"
            onClick={() => navigate("/interview")}
            className="result-primary-button"
          >
            <RotateCcw size={18} />
            Practice Again
            <ArrowRight size={17} />
          </button>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="result-secondary-button"
          >
            <Home size={18} />
            Back to Dashboard
          </button>

        </section>

        <footer className="result-footer">
          © 2026 InterviewAI. Keep learning and improving.
        </footer>

      </main>
    </div>
  );
}

export default InterviewResult;
