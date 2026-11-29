
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";

import {
  BrainCircuit,
  ArrowLeft,
  ArrowRight,
  Code2,
  Users,
  Clock,
  Briefcase,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Zap,
  Target,
} from "lucide-react";

import "./InterviewSetup.css";

function InterviewSetup() {
  const navigate = useNavigate();
  const location = useLocation();

  // Form states
  const [role, setRole] = useState("Frontend Developer");
  const [level, setLevel] = useState("Fresher");
  const [category, setCategory] = useState("Technical");
  const [duration, setDuration] = useState("15");

  // Available job roles
  const roles = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Python Developer",
    "Java Developer",
    "Software Engineer",
    "Data Analyst",
    "Other",
  ];

  // Experience levels
  const levels = [
    "Fresher",
    "0-2 Years",
    "2-5 Years",
    "5+ Years",
  ];

  // Selected interview mode
  const selectedMode =
    location.state?.mode ||
    localStorage.getItem("interviewMode") ||
    "Video";

  // Available durations
  const durations = [
    {
      value: "10",
      label: "10 Minutes",
      description: "Quick practice",
    },
    {
      value: "15",
      label: "15 Minutes",
      description: "Standard session",
    },
    {
      value: "30",
      label: "30 Minutes",
      description: "Deep practice",
    },
  ];

  // Save interview settings
  const saveInterviewSettings = () => {
    const settings = {
      role,
      level,
      category,
      duration: Number(duration),
      mode: selectedMode,
    };

    localStorage.setItem(
      "interviewSettings",
      JSON.stringify(settings)
    );
  };

  // Start selected interview
  const handleStart = (e) => {
    e.preventDefault();

    saveInterviewSettings();

    if (selectedMode === "Video") {
      navigate("/video-interview");
    } else {
      navigate("/written-interview");
    }
  };

  return (
    <div className="interview-setup-page">

      {/* Background Effects */}
      <div className="setup-glow setup-glow-one"></div>
      <div className="setup-glow setup-glow-two"></div>

      {/* Navbar */}
      <header className="setup-navbar">
        <div className="setup-nav-inner">

          <Link to="/dashboard" className="setup-logo">
            <div className="setup-logo-icon">
              <BrainCircuit size={25} />
            </div>

            <span>
              Interview<span>AI</span>
            </span>
          </Link>

          <Link to="/dashboard" className="setup-back">
            <ArrowLeft size={17} />
            Dashboard
          </Link>

        </div>
      </header>

      <main className="setup-container">

        {/* Heading */}
        <div className="setup-heading">

          <div className="setup-badge">
            <Sparkles size={15} />
            PERSONALIZED INTERVIEW
          </div>

          <h1>
            Set Up Your
            <span> Interview</span>
          </h1>

          <p>
            Customize your practice session and prepare
            yourself for your next big opportunity.
          </p>

        </div>

        {/* Progress */}
        <div className="setup-progress">

          <div className="progress-item active">
            <div className="progress-circle">1</div>

            <div>
              <strong>Setup</strong>
              <small>Configure session</small>
            </div>
          </div>

          <div className="progress-line"></div>

          <div className="progress-item">
            <div className="progress-circle">2</div>

            <div>
              <strong>Practice</strong>
              <small>Answer questions</small>
            </div>
          </div>

          <div className="progress-line"></div>

          <div className="progress-item">
            <div className="progress-circle">3</div>

            <div>
              <strong>Results</strong>
              <small>View performance</small>
            </div>
          </div>

        </div>

        {/* Setup Form */}
        <form
          onSubmit={handleStart}
          className="setup-form"
        >

          {/* Job Role */}
          <section className="setup-card">

            <div className="setup-card-heading">

              <div className="setup-icon blue-icon">
                <Briefcase size={22} />
              </div>

              <div>
                <h2>Select Job Role</h2>

                <p>
                  Which position are you preparing for?
                </p>
              </div>

              <span className="setup-number">01</span>

            </div>

            <label className="setup-label">
              Target Job Position
            </label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="setup-select"
            >
              {roles.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

          </section>

          {/* Experience Level */}
          <section className="setup-card">

            <div className="setup-card-heading">

              <div className="setup-icon purple-icon">
                <GraduationCap size={22} />
              </div>

              <div>
                <h2>Experience Level</h2>

                <p>
                  Choose your current experience level.
                </p>
              </div>

              <span className="setup-number">02</span>

            </div>

            <div className="level-grid">

              {levels.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setLevel(item)}
                  className={`level-option ${
                    level === item ? "selected" : ""
                  }`}
                >
                  {level === item && (
                    <CheckCircle2 size={17} />
                  )}

                  <span>{item}</span>
                </button>
              ))}

            </div>

          </section>

          {/* Interview Category */}
          <section className="setup-card">

            <div className="setup-card-heading">

              <div className="setup-icon green-icon">
                <Target size={22} />
              </div>

              <div>
                <h2>Interview Category</h2>

                <p>
                  Select the type of interview.
                </p>
              </div>

              <span className="setup-number">03</span>

            </div>

            <div className="category-grid">

              {/* Technical */}
              <button
                type="button"
                onClick={() => setCategory("Technical")}
                className={`category-option ${
                  category === "Technical" ? "selected" : ""
                }`}
              >

                <div className="category-top">

                  <div className="category-icon technical-color">
                    <Code2 size={27} />
                  </div>

                  {category === "Technical" && (
                    <CheckCircle2 size={20} />
                  )}

                </div>

                <h3>Technical Interview</h3>

                <p>
                  Programming, DSA, databases, algorithms
                  and technical concepts.
                </p>

                <span className="category-tag">
                  CODING & TECHNOLOGY
                </span>

              </button>

              {/* HR */}
              <button
                type="button"
                onClick={() => setCategory("HR")}
                className={`category-option ${
                  category === "HR" ? "selected" : ""
                }`}
              >

                <div className="category-top">

                  <div className="category-icon hr-color">
                    <Users size={27} />
                  </div>

                  {category === "HR" && (
                    <CheckCircle2 size={20} />
                  )}

                </div>

                <h3>HR Interview</h3>

                <p>
                  Communication, strengths, career goals
                  and behavioral questions.
                </p>

                <span className="category-tag">
                  COMMUNICATION & BEHAVIOR
                </span>

              </button>

            </div>

          </section>

          {/* Duration */}
          <section className="setup-card">

            <div className="setup-card-heading">

              <div className="setup-icon orange-icon">
                <Clock size={22} />
              </div>

              <div>
                <h2>Interview Duration</h2>

                <p>
                  How long do you want to practice?
                </p>
              </div>

              <span className="setup-number">04</span>

            </div>

            <div className="duration-grid">

              {durations.map((item) => (
                <button
                  type="button"
                  key={item.value}
                  onClick={() => setDuration(item.value)}
                  className={`duration-option ${
                    duration === item.value ? "selected" : ""
                  }`}
                >

                  <div className="duration-top">

                    <Zap size={19} />

                    {duration === item.value && (
                      <CheckCircle2 size={18} />
                    )}

                  </div>

                  <h3>{item.label}</h3>

                  <p>{item.description}</p>

                </button>
              ))}

            </div>

          </section>

          {/* Summary */}
          <div className="setup-summary">

            <div className="summary-icon">
              <Sparkles size={20} />
            </div>

            <div>
              <h3>Your Interview Setup</h3>

              <p>
                {selectedMode} · {role} · {level} · {category} · {duration} minutes
              </p>
            </div>

          </div>

          {/* Start Selected Interview */}
          <button
            type="submit"
            className="setup-submit"
          >

            <span>
              {selectedMode === "Video"
                ? "Start Video Interview"
                : "Start Written Interview"}
            </span>

            <ArrowRight size={21} />

          </button>

        </form>

        {/* Footer */}
        <p className="setup-footer">
          Your selections will be saved before starting your
          practice session.
        </p>

      </main>

    </div>
  );
}

export default InterviewSetup;
