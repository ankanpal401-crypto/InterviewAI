
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BrainCircuit,
  Clock,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Code2,
  Users,
  Timer,
  Flag,
} from "lucide-react";

import "./InterviewRoom.css";

const questionBank = {
  Technical: [
    "What is the difference between HTML and HTML5?",
    "Explain the difference between let, const and var in JavaScript.",
    "What is React and why is it used?",
    "What is the difference between SQL and NoSQL databases?",
    "Explain Object-Oriented Programming and its main principles.",
    "What is the difference between an array and a linked list?",
    "What is an API and how does it work?",
    "Explain the difference between frontend and backend development.",
    "What is the purpose of Git and GitHub?",
    "What is the difference between stack and queue?",
  ],
  HR: [
    "Tell me about yourself.",
    "What are your greatest strengths?",
    "What is one area you want to improve?",
    "Why do you want to work with our company?",
    "Where do you see yourself in five years?",
    "How do you handle challenging situations?",
    "Describe a project you have worked on.",
    "How do you manage your time and priorities?",
    "Why should we select you?",
    "Do you prefer working independently or in a team?",
  ],
};

function InterviewRoom() {
  const navigate = useNavigate();

  const settings = JSON.parse(
    localStorage.getItem("interviewSettings") || "{}"
  );

  const role = settings.role || "Software Engineer";
  const category = settings.category || "Technical";
  const duration = Number(settings.duration) || 15;

  const questions =
    questionBank[category] || questionBank.Technical;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState(
    Array(questions.length).fill("")
  );
  const [answer, setAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [submitted, setSubmitted] = useState(false);

  const effectiveAnswers = [...answers];
  effectiveAnswers[currentQuestion] = answer;

  const answeredCount = effectiveAnswers.filter(
    (item) => item.trim() !== ""
  ).length;

  const finishInterview = (finalAnswers) => {
    navigate("/interview/result", {
      state: {
        answers: finalAnswers,
        questions,
        role,
        category,
      },
    });
  };

  const saveCurrentAnswer = () => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestion] = answer;

    setAnswers(updatedAnswers);

    return updatedAnswers;
  };

  const handleNext = () => {
    const updatedAnswers = saveCurrentAnswer();

    if (currentQuestion < questions.length - 1) {
      const nextIndex = currentQuestion + 1;

      setCurrentQuestion(nextIndex);
      setAnswer(updatedAnswers[nextIndex]);
    } else {
      finishInterview(updatedAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      const updatedAnswers = saveCurrentAnswer();
      const previousIndex = currentQuestion - 1;

      setCurrentQuestion(previousIndex);
      setAnswer(updatedAnswers[previousIndex]);
    }
  };

  const handleFinish = () => {
    const updatedAnswers = saveCurrentAnswer();
    finishInterview(updatedAnswers);
  };

  const handleQuestionSelect = (index) => {
    const updatedAnswers = saveCurrentAnswer();

    setCurrentQuestion(index);
    setAnswer(updatedAnswers[index]);
  };

  // Interview countdown
  useEffect(() => {
    if (submitted) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          clearInterval(timer);
          setSubmitted(true);
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted]);

  // Automatically submit when time runs out
  useEffect(() => {
    if (submitted) {
      const finalAnswers = [...answers];
      finalAnswers[currentQuestion] = answer;

      finishInterview(finalAnswers);
    }
  }, [submitted]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const progress =
    ((currentQuestion + 1) / questions.length) * 100;

  const isTimeLow = timeLeft <= 60;

  return (
    <div className="room-page">

      {/* Background */}
      <div className="room-glow room-glow-one"></div>
      <div className="room-glow room-glow-two"></div>

      {/* Navbar */}
      <header className="room-navbar">
        <div className="room-nav-inner">

          <div className="room-brand">
            <div className="room-brand-icon">
              <BrainCircuit size={24} />
            </div>

            <div>
              <h1>
                Interview<span>AI</span>
              </h1>
              <p>Practice Session</p>
            </div>
          </div>

          <div className="room-live-status">
            <span className="live-dot"></span>
            LIVE INTERVIEW
          </div>

          <div
            className={`room-timer ${
              isTimeLow ? "timer-warning" : ""
            }`}
          >
            <Clock size={19} />

            <div>
              <small>TIME REMAINING</small>
              <strong>{formatTime(timeLeft)}</strong>
            </div>
          </div>

        </div>
      </header>

      <main className="room-container">

        {/* Page Header */}
        <div className="room-page-heading">

          <div>
            <div className="room-eyebrow">
              <span className="room-eyebrow-icon">
                {category === "Technical" ? (
                  <Code2 size={15} />
                ) : (
                  <Users size={15} />
                )}
              </span>

              {category.toUpperCase()} ROUND
            </div>

            <h2>{role} Interview</h2>

            <p>
              Focus on each question and give your best answer.
            </p>
          </div>

          <button
            type="button"
            className="room-exit-button"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={17} />
            Exit Session
          </button>

        </div>

        {/* Main Layout */}
        <div className="room-layout">

          {/* Left Content */}
          <div className="room-main-content">

            {/* Progress Card */}
            <section className="room-progress-card">

              <div className="room-progress-top">
                <div>
                  <span className="room-muted-label">
                    YOUR PROGRESS
                  </span>

                  <h3>
                    Question {currentQuestion + 1}
                    <span> of {questions.length}</span>
                  </h3>
                </div>

                <div className="room-progress-percentage">
                  {Math.round(progress)}%
                </div>
              </div>

              <div className="room-progress-track">
                <div
                  className="room-progress-fill"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <div className="room-progress-bottom">
                <span>{answeredCount} Answered</span>
                <span>
                  {questions.length - answeredCount} Remaining
                </span>
              </div>

            </section>

            {/* Question Card */}
            <section className="room-question-card">

              <div className="room-question-header">
                <div className="question-label">
                  <span className="question-label-icon">
                    <Flag size={17} />
                  </span>
                  INTERVIEW QUESTION
                </div>

                <span className="question-number">
                  Q{String(currentQuestion + 1).padStart(2, "0")}
                </span>
              </div>

              <h2 className="room-question-text">
                {questions[currentQuestion]}
              </h2>

              <div className="room-question-divider"></div>

              {/* Answer Area */}
              <div className="room-answer-section">

                <div className="room-answer-heading">
                  <label htmlFor="interview-answer">
                    Your Answer
                  </label>

                  <span>TEXT RESPONSE</span>
                </div>

                <textarea
                  id="interview-answer"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Start writing your answer here. Explain your thoughts clearly..."
                  rows={9}
                  className="room-answer-input"
                />

                <div className="room-answer-hint">
                  <AlertCircle size={15} />

                  <span>
                    Your answer is saved when you navigate
                    to another question.
                  </span>
                </div>

              </div>

              {/* Navigation */}
              <div className="room-navigation">

                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="room-previous-button"
                >
                  <ArrowLeft size={18} />
                  Previous
                </button>

                {currentQuestion === questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="room-finish-button"
                  >
                    Finish Interview
                    <CheckCircle2 size={19} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="room-next-button"
                  >
                    Next Question
                    <ArrowRight size={19} />
                  </button>
                )}

              </div>

            </section>

            {/* Helpful Tip */}
            <div className="room-tip">
              <div className="room-tip-icon">
                <BrainCircuit size={20} />
              </div>

              <div>
                <strong>Interview Tip</strong>
                <p>
                  Structure your answers clearly. Give a direct
                  explanation and use a relevant example when possible.
                </p>
              </div>
            </div>

          </div>

          {/* Right Sidebar */}
          <aside className="room-sidebar">

            {/* Session Overview */}
            <section className="room-sidebar-card">

              <div className="sidebar-card-heading">
                <h3>Session Overview</h3>
                <span className="overview-status">ACTIVE</span>
              </div>

              <div className="overview-item">
                <span>Job Role</span>
                <strong>{role}</strong>
              </div>

              <div className="overview-item">
                <span>Category</span>
                <strong>{category}</strong>
              </div>

              <div className="overview-item">
                <span>Duration</span>
                <strong>{duration} Minutes</strong>
              </div>

              <div className="overview-item">
                <span>Experience</span>
                <strong>
                  {settings.level || "Fresher"}
                </strong>
              </div>

            </section>

            {/* Question Navigator */}
            <section className="room-sidebar-card">

              <div className="sidebar-card-heading">
                <h3>Question Navigator</h3>
                <span className="navigator-count">
                  {currentQuestion + 1}/{questions.length}
                </span>
              </div>

              <div className="room-question-grid">

                {questions.map((_, index) => {
                  const isCurrent = currentQuestion === index;
                  const isAnswered =
                    effectiveAnswers[index].trim() !== "";

                  return (
                    <button
                      type="button"
                      key={index}
                      onClick={() => handleQuestionSelect(index)}
                      aria-label={`Go to question ${index + 1}`}
                      aria-current={isCurrent ? "step" : undefined}
                      className={`room-question-number ${
                        isCurrent
                          ? "current"
                          : isAnswered
                          ? "answered"
                          : ""
                      }`}
                    >
                      {isAnswered && !isCurrent ? (
                        <CheckCircle2 size={16} />
                      ) : (
                        index + 1
                      )}
                    </button>
                  );
                })}

              </div>

              <div className="navigator-legend">
                <span>
                  <i className="legend-current"></i>
                  Current
                </span>

                <span>
                  <i className="legend-answered"></i>
                  Answered
                </span>

                <span>
                  <i className="legend-pending"></i>
                  Pending
                </span>
              </div>

            </section>

            {/* Time Card */}
            <section className="room-time-card">
              <div className="time-card-icon">
                <Timer size={22} />
              </div>

              <div>
                <span>TIME LEFT</span>
                <h3>{formatTime(timeLeft)}</h3>
                <p>Manage your time effectively.</p>
              </div>
            </section>

            {/* End Interview */}
            <button
              type="button"
              onClick={handleFinish}
              className="room-end-button"
            >
              <CheckCircle2 size={18} />
              End Interview
            </button>

          </aside>

        </div>

        <footer className="room-footer">
          <BrainCircuit size={16} />
          Powered by InterviewAI
        </footer>

      </main>
    </div>
  );
}

export default InterviewRoom;
