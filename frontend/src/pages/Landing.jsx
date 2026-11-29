import { useState } from "react";
import { Link } from "react-router-dom";

import {
  BrainCircuit,
  ArrowRight,
  Menu,
  X,
  Code2,
  Mic,
  BarChart3,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  PlayCircle,
  Users,
  Target,
  Clock,
  Zap,
  ChevronRight,
  Activity,
  Cpu,
} from "lucide-react";

import "./Landing.css";

function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  const features = [
    {
      icon: Code2,
      title: "Technical Interviews",
      description:
        "Practice programming, data structures, OOP, algorithms, and technical questions.",
      color: "blue",
      number: "01",
    },
    {
      icon: Mic,
      title: "HR Interview Practice",
      description:
        "Prepare for common HR questions and develop confident professional communication.",
      color: "purple",
      number: "02",
    },
    {
      icon: BarChart3,
      title: "Progress Tracking",
      description:
        "Review your completed questions, answers, and interview practice history.",
      color: "cyan",
      number: "03",
    },
    {
      icon: ShieldCheck,
      title: "Practice Anytime",
      description:
        "Build confidence with structured mock interviews at your own pace.",
      color: "green",
      number: "04",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: Users,
      title: "Create Your Account",
      description:
        "Sign up and access your personal interview preparation dashboard.",
    },
    {
      number: "02",
      icon: Target,
      title: "Choose Your Interview",
      description:
        "Select your job role, experience level, category, and duration.",
    },
    {
      number: "03",
      icon: BrainCircuit,
      title: "Practice Questions",
      description:
        "Answer questions in a structured interview environment.",
    },
    {
      number: "04",
      icon: BarChart3,
      title: "Review Your Results",
      description:
        "Check your answers and track your interview completion progress.",
    },
  ];

  return (
    <div className="landing-page">

      {/* BACKGROUND */}
      <div className="landing-background">
        <div className="landing-grid"></div>
        <div className="landing-orb landing-orb-one"></div>
        <div className="landing-orb landing-orb-two"></div>
        <div className="landing-orb landing-orb-three"></div>
      </div>

      {/* NAVBAR */}
      <header className="landing-navbar">
        <div className="landing-nav-container">

          <Link to="/" className="landing-logo">
            <div className="landing-logo-icon">
              <BrainCircuit size={25} />
            </div>

            <span>
              Interview<span>AI</span>
            </span>
          </Link>

          <nav className={`landing-nav-links ${menuOpen ? "active" : ""}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>

            <a href="#features" onClick={() => setMenuOpen(false)}>
              Features
            </a>

            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
              How It Works
            </a>

            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>

            <div className="landing-mobile-actions">
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>

              <Link
                to="/register"
                className="landing-mobile-register"
                onClick={() => setMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </nav>

          <div className="landing-nav-actions">
            <Link to="/login" className="landing-login">
              Login
            </Link>

            <Link to="/register" className="landing-nav-cta">
              Get Started
              <ArrowRight size={16} />
            </Link>
          </div>

          <button
            type="button"
            className="landing-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </header>

      <main>

        {/* HERO SECTION */}
        <section id="home" className="landing-hero">

          <div className="landing-hero-container">

            {/* LEFT CONTENT */}
            <div className="landing-hero-content">

              <div className="landing-eyebrow">
                <span className="landing-eyebrow-dot"></span>
                THE SMARTER WAY TO PREPARE
                <Sparkles size={15} />
              </div>

              <h1>
                Your Next Interview.
                <br />
                <span> Your Best Performance.</span>
              </h1>

              <p className="landing-hero-description">
                Turn interview preparation into a smarter experience.
                Practice technical and HR questions, review your answers,
                and build confidence one session at a time.
              </p>

              <div className="landing-hero-buttons">

                <Link
                  to="/register"
                  className="landing-primary-button"
                >
                  Start Practicing
                  <ArrowRight size={19} />
                </Link>

                <a
                  href="#features"
                  className="landing-secondary-button"
                >
                  <PlayCircle size={19} />
                  Explore Platform
                </a>

              </div>

              <div className="landing-trust-points">
                <span>
                  <CheckCircle2 size={16} />
                  Technical Practice
                </span>

                <span>
                  <CheckCircle2 size={16} />
                  HR Preparation
                </span>

                <span>
                  <CheckCircle2 size={16} />
                  Progress History
                </span>
              </div>

              <div className="landing-hero-bottom">
                <div className="landing-mini-avatars">
                  <span><Users size={14} /></span>
                  <span><Code2 size={14} /></span>
                  <span><BrainCircuit size={14} /></span>
                </div>

                <p>
                  <strong>Practice with purpose.</strong>
                  <br />
                  Prepare for the opportunities ahead.
                </p>
              </div>

            </div>

            {/* RIGHT AI VISUAL */}
            <div className="landing-hero-visual">

              <div className="landing-visual-orbit orbit-one"></div>
              <div className="landing-visual-orbit orbit-two"></div>

              <div className="landing-ai-card">

                <div className="landing-ai-header">

                  <div className="landing-ai-brand">
                    <div className="landing-ai-brand-icon">
                      <BrainCircuit size={21} />
                    </div>

                    <div>
                      <strong>InterviewAI</strong>
                      <span>YOUR PRACTICE SPACE</span>
                    </div>
                  </div>

                  <div className="landing-live-status">
                    <span></span>
                    LIVE PREVIEW
                  </div>

                </div>

                <div className="landing-ai-welcome">
                  <span>YOUR NEXT STEP STARTS HERE</span>
                  <h2>Ready to practice?</h2>
                  <p>Choose your interview and get started.</p>
                </div>

                <div className="landing-interview-preview">

                  <div className="landing-preview-top">
                    <div className="landing-preview-icon">
                      <Code2 size={20} />
                    </div>

                    <div>
                      <span>INTERVIEW CATEGORY</span>
                      <h3>Technical Interview</h3>
                    </div>

                    <div className="landing-preview-arrow">
                      <ChevronRight size={19} />
                    </div>
                  </div>

                  <div className="landing-preview-question">
                    <div className="landing-question-meta">
                      <span>QUESTION PREVIEW</span>
                      <span>01 / 10</span>
                    </div>

                    <h3>
                      What is Object-Oriented Programming?
                    </h3>

                    <p>
                      Explain the core concepts of OOP and their
                      practical applications.
                    </p>

                    <div className="landing-question-lines">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>

                  <div className="landing-preview-footer">
                    <div>
                      <Clock size={16} />
                      <span>Timed practice</span>
                    </div>

                    <div>
                      <Activity size={16} />
                      <span>Progress tracking</span>
                    </div>
                  </div>

                </div>

                <div className="landing-ai-bottom">

                  <div className="landing-ai-bottom-icon">
                    <Sparkles size={20} />
                  </div>

                  <div>
                    <strong>Keep moving forward</strong>
                    <span>Your preparation journey begins here.</span>
                  </div>

                  <Zap size={20} className="landing-ai-zap" />

                </div>

              </div>

              {/* FLOATING CARDS */}
              <div className="landing-floating-card landing-floating-one">
                <div className="landing-floating-icon purple">
                  <BrainCircuit size={20} />
                </div>

                <div>
                  <strong>Smart Preparation</strong>
                  <span>Practice with purpose</span>
                </div>
              </div>

              <div className="landing-floating-card landing-floating-two">
                <div className="landing-floating-icon green">
                  <CheckCircle2 size={20} />
                </div>

                <div>
                  <strong>Session History</strong>
                  <span>Review your progress</span>
                </div>
              </div>

            </div>

          </div>

        </section>

        {/* PLATFORM STATS */}
        <section className="landing-stats">
          <div className="landing-stats-container">

            <div>
              <BrainCircuit size={22} />
              <strong>AI-INSPIRED</strong>
              <span>Practice Experience</span>
            </div>

            <div>
              <Code2 size={22} />
              <strong>TECHNICAL</strong>
              <span>Interview Practice</span>
            </div>

            <div>
              <Users size={22} />
              <strong>HR</strong>
              <span>Interview Preparation</span>
            </div>

            <div>
              <BarChart3 size={22} />
              <strong>PROGRESS</strong>
              <span>Session Tracking</span>
            </div>

          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="landing-section">

          <div className="landing-section-heading">
            <div className="landing-section-badge">
              <Sparkles size={14} />
              PLATFORM FEATURES
            </div>

            <h2>
              Everything You Need.
              <br />
              <span>One Smart Platform.</span>
            </h2>

            <p>
              A focused environment to help you practice, prepare,
              and improve your interview skills.
            </p>
          </div>

          <div className="landing-features-grid">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  className={`landing-feature-card ${feature.color}`}
                  key={feature.number}
                >
                  <div className="landing-feature-top">
                    <span>{feature.number}</span>

                    <div className="landing-feature-icon">
                      <Icon size={25} />
                    </div>
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <div className="landing-feature-bottom">
                    <span>EXPLORE FEATURE</span>
                    <ArrowRight size={17} />
                  </div>
                </article>
              );
            })}

          </div>

        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="landing-process-section">

          <div className="landing-section-heading">
            <div className="landing-section-badge">
              <Cpu size={14} />
              YOUR JOURNEY
            </div>

            <h2>
              Four Steps.
              <span> Better Preparation.</span>
            </h2>

            <p>
              Start your interview preparation journey with a simple process.
            </p>
          </div>

          <div className="landing-timeline">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div className="landing-step" key={step.number}>

                  <div className="landing-step-number">
                    {step.number}
                  </div>

                  <div className="landing-step-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </div>
              );
            })}

          </div>

        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="landing-about-section">

          <div className="landing-about-card">

            <div className="landing-about-content">
              <div className="landing-section-badge">
                <BrainCircuit size={14} />
                ABOUT INTERVIEWAI
              </div>

              <h2>
                Preparation is the
                <span> First Step to Success.</span>
              </h2>

              <p>
                InterviewAI provides a structured place to practice
                technical and HR interview questions. Complete practice
                sessions, revisit your answers, and keep building your skills.
              </p>

              <Link to="/register" className="landing-about-button">
                Begin Your Journey
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="landing-about-visual">
              <div className="landing-about-circle">
                <BrainCircuit size={76} />
              </div>

              <div className="landing-about-label">
                <Sparkles size={16} />
                THINK. PRACTICE. PROGRESS.
              </div>
            </div>

          </div>

        </section>

        {/* CTA */}
        <section className="landing-cta-section">

          <div className="landing-cta-card">

            <div className="landing-cta-glow"></div>

            <div className="landing-cta-content">
              <div className="landing-section-badge">
                <Zap size={14} />
                YOUR NEXT CHAPTER
              </div>

              <h2>
                Make Your Next Interview
                <span> Your Best One.</span>
              </h2>

              <p>
                Start practicing today and take another step
                towards your career goals.
              </p>

              <Link to="/register" className="landing-cta-button">
                Create Your Free Account
                <ArrowRight size={19} />
              </Link>
            </div>

            <div className="landing-cta-decoration">
              <BrainCircuit size={115} />
            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="landing-footer">

        <div className="landing-footer-container">

          <Link to="/" className="landing-logo">
            <div className="landing-logo-icon">
              <BrainCircuit size={22} />
            </div>

            <span>
              Interview<span>AI</span>
            </span>
          </Link>

          <p>
            Practice. Prepare. Progress.
          </p>

          <div className="landing-footer-links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <Link to="/login">Login</Link>
          </div>

        </div>

        <div className="landing-footer-bottom">
          © {new Date().getFullYear()} Mock InterviewAI Practice. Created by Ankan Pal.
        </div>

      </footer>

    </div>
  );
}

export default Landing;
