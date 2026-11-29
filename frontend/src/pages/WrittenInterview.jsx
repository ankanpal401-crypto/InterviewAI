
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BrainCircuit,
  ArrowLeft,
  ArrowRight,
  FileText,
  Clock,
  Briefcase,
  Sparkles,
  Send,
  CheckCircle2,
  Loader2,
  Trophy,
  RotateCcw,
  Target,
  Zap,
  ShieldCheck,
  Award,
} from "lucide-react";

import "./WrittenInterview.css";

const API_URL = "https://interviewai-bjup.onrender.com/api/ai-interview/turn";
const MAX_QUESTIONS = 5;

function WrittenInterview() {
  const navigate = useNavigate();
  const startedRef = useRef(false);

  const [settings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("interviewSettings"));
    } catch {
      return null;
    }
  });

  const [history, setHistory] = useState([]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [currentScore, setCurrentScore] = useState(0);
  const [scores, setScores] = useState([]);
  const [summary, setSummary] = useState("");
  const [questionNumber, setQuestionNumber] = useState(1);

  const [loading, setLoading] = useState(false);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState("");

  // Generate the first question
  useEffect(() => {
    if (!settings || startedRef.current) return;

    startedRef.current = true;

    const startInterview = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            role: settings.role,
            history: [],
            answer: "",
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to start interview.");
        }

        if (!data.next_question) {
          throw new Error("AI did not generate a question.");
        }

        setQuestion(data.next_question);

        setHistory([
          {
            speaker: "AI",
            text: data.next_question,
          },
        ]);
      } catch (err) {
        setError(err.message || "Something went wrong.");
        startedRef.current = false;
      } finally {
        setLoading(false);
      }
    };

    startInterview();
  }, [settings]);

  // Submit candidate answer
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!answer.trim() || loading || finished) return;

    try {
      setLoading(true);
      setError("");

      const submittedAnswer = answer.trim();

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          role: settings.role,
          history,
          answer: submittedAnswer,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit answer.");
      }

      const updatedScores = [...scores, data.score];

      setScores(updatedScores);
      setFeedback(data.feedback || "");
      setCurrentScore(data.score);

      const updatedHistory = [
        ...history,
        {
          speaker: "Candidate",
          text: submittedAnswer,
        },
      ];

      if (data.finished || updatedScores.length >= MAX_QUESTIONS) {
        setHistory(updatedHistory);
        setSummary(data.summary || "Your interview has been completed.");
        setFinished(true);
        setAnswer("");
      } else {
        if (!data.next_question) {
          throw new Error("AI did not generate the next question.");
        }

        updatedHistory.push({
          speaker: "AI",
          text: data.next_question,
        });

        setHistory(updatedHistory);
        setQuestion(data.next_question);
        setQuestionNumber(updatedScores.length + 1);
        setAnswer("");
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const averageScore =
    scores.length > 0
      ? (
          scores.reduce((total, score) => total + score, 0) /
          scores.length
        ).toFixed(1)
      : "0";

  const restartInterview = () => {
    window.location.reload();
  };

  if (!settings) {
    return (
      <div className="written-interview-page">
        <header className="written-header">
          <div className="written-logo">
            <div className="logo-icon">
              <BrainCircuit size={23} />
            </div>
            <span>Interview<span>AI</span></span>
          </div>
        </header>

        <main className="written-container">
          <section className="written-settings empty-settings">
            <Target size={42} />
            <h2>No Interview Settings Found</h2>
            <p>Please complete your interview setup first.</p>

            <button
              className="written-submit-btn"
              onClick={() => navigate("/practice-interview")}
            >
              Choose Interview Mode
              <ArrowRight size={18} />
            </button>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="written-interview-page">
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      {/* Navigation */}
      <header className="written-header">
        <div className="written-logo">
          <div className="logo-icon">
            <BrainCircuit size={23} />
          </div>

          <span>
            Interview<span>AI</span>
          </span>
        </div>

        <div className="header-right">
          <div className="ai-status">
            <span className="status-dot"></span>
            Gemini AI Active
          </div>

          <button
            className="written-back-btn"
            onClick={() => navigate("/practice-interview")}
            disabled={loading}
          >
            <ArrowLeft size={17} />
            Back to Modes
          </button>
        </div>
      </header>

      <main className="written-container">

        {/* Hero section */}
        <section className="written-heading">
          <div className="written-heading-icon">
            <BrainCircuit size={34} />
            <span className="heading-sparkle">
              <Sparkles size={16} />
            </span>
          </div>

          <div className="written-badge">
            <span className="badge-dot"></span>
            AI POWERED EXPERIENCE
          </div>

          <h1>
            Master Your Next
            <span> Interview.</span>
          </h1>

          <p>
            Practice real-world interview questions, improve your answers,
            and get intelligent feedback powered by Gemini AI.
          </p>
        </section>

        {/* Interview information */}
        <section className="written-settings">
          <div className="settings-heading">
            <div>
              <span className="section-eyebrow">YOUR SESSION</span>
              <h2>Interview Overview</h2>
            </div>

            <div className="session-tag">
              <ShieldCheck size={16} />
              Personalized
            </div>
          </div>

          <div className="written-details-grid">
            <div className="written-detail">
              <div className="detail-icon purple">
                <Briefcase size={20} />
              </div>
              <div>
                <span>Job Role</span>
                <strong>{settings.role}</strong>
              </div>
            </div>

            <div className="written-detail">
              <div className="detail-icon cyan">
                <Award size={20} />
              </div>
              <div>
                <span>Experience</span>
                <strong>{settings.level}</strong>
              </div>
            </div>

            <div className="written-detail">
              <div className="detail-icon blue">
                <FileText size={20} />
              </div>
              <div>
                <span>Category</span>
                <strong>{settings.category}</strong>
              </div>
            </div>

            <div className="written-detail">
              <div className="detail-icon orange">
                <Clock size={20} />
              </div>
              <div>
                <span>Duration</span>
                <strong>{settings.duration} Minutes</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Error message */}
        {error && (
          <div className="written-error">
            <div className="error-icon">
              <ShieldCheck size={22} />
            </div>

            <div className="error-content">
              <strong>Something went wrong</strong>
              <p>{error}</p>

              <button onClick={restartInterview}>
                <RotateCcw size={15} />
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Loading screen */}
        {loading && !question && !finished && (
          <section className="written-question-card written-loading">
            <div className="loading-animation">
              <BrainCircuit size={40} />
              <span></span>
            </div>

            <span className="section-eyebrow">GEMINI AI</span>

            <h2>Preparing Your Interview</h2>

            <p>
              Your AI interviewer is analyzing your selected role
              and preparing your first question.
            </p>

            <div className="loading-line">
              <span></span>
            </div>

            <div className="loading-caption">
              <Sparkles size={15} />
              Generating your personalized experience...
            </div>
          </section>
        )}

        {/* Interview question */}
        {!finished && question && (
          <section className="written-question-card">

            <div className="question-topbar">
              <div className="question-number">
                <span className="question-number-icon">
                  <Target size={18} />
                </span>
                <div>
                  <span>YOUR PROGRESS</span>
                  <strong>
                    Question {questionNumber} of {MAX_QUESTIONS}
                  </strong>
                </div>
              </div>

              <div className="progress-percentage">
                {Math.round((questionNumber / MAX_QUESTIONS) * 100)}%
              </div>
            </div>

            <div className="written-progress-track">
              <div
                className="written-progress-fill"
                style={{
                  width: `${(questionNumber / MAX_QUESTIONS) * 100}%`,
                }}
              />
            </div>

            <div className="question-content">
              <div className="written-question-label">
                <div className="ai-avatar">
                  <BrainCircuit size={20} />
                </div>

                <div>
                  <strong>AI Interviewer</strong>
                  <span>
                    <span className="status-dot"></span>
                    Ready for your answer
                  </span>
                </div>

                <div className="question-ai-badge">
                  <Sparkles size={13} />
                  AI Question
                </div>
              </div>

              <div className="question-title">
                <span className="question-label-small">
                  INTERVIEW QUESTION
                </span>

                <h2>{question}</h2>

                <p>
                  Take a moment to organize your thoughts and provide
                  a clear, structured answer.
                </p>
              </div>
            </div>

            {/* Previous feedback */}
            {feedback && (
              <div className="written-feedback">
                <div className="feedback-top">
                  <div className="feedback-heading">
                    <CheckCircle2 size={21} />
                    <strong>AI Performance Feedback</strong>
                  </div>

                  <div className="feedback-score">
                    {currentScore}/10
                  </div>
                </div>

                <p>{feedback}</p>

                <span className="feedback-caption">
                  Feedback from your previous answer
                </span>
              </div>
            )}

            {/* Answer form */}
            <form onSubmit={handleSubmit}>
              <div className="answer-heading">
                <label htmlFor="written-answer">
                  Your Answer
                </label>

                <span>
                  <Zap size={14} />
                  Be clear and specific
                </span>
              </div>

              <div className="answer-input-wrapper">
                <textarea
                  id="written-answer"
                  className="written-answer-input"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Start writing your answer here...

Tip: Explain your approach, include relevant examples, and structure your thoughts clearly."
                  rows={8}
                  maxLength={5000}
                  disabled={loading}
                  required
                />

                <div className="answer-input-bottom">
                  <span>
                    <FileText size={14} />
                    Your response is ready for AI evaluation
                  </span>

                  <span>{answer.length}/5000</span>
                </div>
              </div>

              <div className="written-answer-footer">
                <div className="answer-tip">
                  <Sparkles size={16} />
                  <span>Quality matters more than length.</span>
                </div>

                <button
                  type="submit"
                  className="written-submit-btn"
                  disabled={loading || !answer.trim()}
                >
                  {loading ? (
                    <>
                      <Loader2 className="written-spinner" size={18} />
                      Evaluating Answer...
                    </>
                  ) : (
                    <>
                      Submit Answer
                      <Send size={17} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Final result */}
        {finished && (
          <section className="written-result-card">
            <div className="result-decoration">
              <div className="result-icon">
                <Trophy size={42} />
              </div>
            </div>

            <div className="written-badge">
              <Sparkles size={14} />
              INTERVIEW COMPLETED
            </div>

            <h2>Outstanding Work!</h2>

            <p className="result-description">
              You've completed your AI interview. Here's your
              performance report and personalized feedback.
            </p>

            <div className="written-final-score">
              <span>YOUR AVERAGE SCORE</span>
              <strong>{averageScore}<small>/10</small></strong>
              <div className="score-caption">
                <Award size={15} />
                {scores.length} Questions Evaluated
              </div>
            </div>

            <div className="individual-heading">
              <h3>Performance Breakdown</h3>
              <span>{scores.length} Results</span>
            </div>

            <div className="written-individual-scores">
              {scores.map((score, index) => (
                <div key={index}>
                  <span>Q{index + 1}</span>
                  <strong>{score}/10</strong>
                </div>
              ))}
            </div>

            <div className="written-feedback final-feedback">
              <div className="feedback-heading">
                <BrainCircuit size={21} />
                <strong>Gemini AI Interview Report</strong>
              </div>

              <p>{summary}</p>
            </div>

            <div className="result-actions">
              <button
                className="written-submit-btn"
                onClick={() => navigate("/dashboard")}
              >
                Back to Dashboard
                <ArrowRight size={18} />
              </button>

              <button
                className="written-restart-btn"
                onClick={restartInterview}
              >
                <RotateCcw size={17} />
                Practice Again
              </button>
            </div>
          </section>
        )}

        <footer className="written-footer">
          <div>
            <BrainCircuit size={17} />
            <span>InterviewAI</span>
          </div>

          <p>
            Intelligent practice. Confident performance.
          </p>

          <span className="footer-powered">
            Powered by Gemini AI
          </span>
        </footer>
      </main>
    </div>
  );
}

export default WrittenInterview;
