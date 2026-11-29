
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  BrainCircuit,
  LayoutDashboard,
  Mic,
  History,
  BarChart3,
  LogOut,
  ArrowRight,
  Target,
  Clock,
  Trophy,
  Sparkles,
  User,
  Menu,
  X,
  ChevronRight,
  Zap,
  ShieldCheck,
} from "lucide-react";

import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  // VERIFY USER WITH FLASK BACKEND
  useEffect(() => {
    let cancelled = false;

    const verifyUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await fetch(
          "https://interviewai-bjup.onrender.com/api/me",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success || !data.user) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          navigate("/login", { replace: true });
          return;
        }

        if (!cancelled) {
          setUser(data.user);

          localStorage.setItem(
            "user",
            JSON.stringify(data.user)
          );
        }
      } catch (error) {
        console.error(
          "Dashboard authentication error:",
          error
        );

        if (!cancelled) {
          setAuthError(
            "Unable to connect to the server. Please check that your backend is running."
          );
        }
      } finally {
        if (!cancelled) {
          setAuthLoading(false);
        }
      }
    };

    verifyUser();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const userName = user?.name || "Candidate";

  // CLOSE MOBILE MENU
  const closeMobileMenu = () => {
    setMobileMenu(false);
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  // OPEN INTERVIEW MODE SELECTION
  const handleStartInterview = () => {
    closeMobileMenu();
    navigate("/practice-interview");
  };

  // SIDEBAR MENU ITEMS
  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
      active: true,
    },
    {
      label: "Interview Mode",
      icon: Mic,
      path: "/practice-interview",
    },
  ];

  // DASHBOARD STATISTICS
  const stats = [
    {
      label: "Total Interviews",
      value: "0",
      icon: Target,
      color: "blue",
      note: "Getting started",
    },
    {
      label: "Questions Answered",
      value: "0",
      icon: Mic,
      color: "purple",
      note: "Keep practicing",
    },
    {
      label: "Average Score",
      value: "—",
      icon: Trophy,
      color: "green",
      note: "No score yet",
    },
    {
      label: "Practice Time",
      value: "0h",
      icon: Clock,
      color: "orange",
      note: "Start today",
    },
  ];

  // STAR METHOD
  const starMethod = [
    ["S", "Situation", "Describe the situation."],
    ["T", "Task", "Explain your responsibility."],
    ["A", "Action", "Describe what you did."],
    ["R", "Result", "Share the outcome."],
  ];

  // LOADING SCREEN
  if (authLoading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-icon">
          <BrainCircuit size={42} />
        </div>

        <h2>InterviewAI</h2>
        <p>Preparing your dashboard...</p>
      </div>
    );
  }

  // CONNECTION ERROR
  if (authError) {
    return (
      <div className="dashboard-error">
        <div className="loading-icon">
          <BrainCircuit size={42} />
        </div>

        <h2>Connection Problem</h2>
        <p>{authError}</p>

        <button
          type="button"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>

        <button
          type="button"
          onClick={handleLogout}
        >
          Back to Login
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-page">

      {/* BACKGROUND EFFECTS */}

      <div className="dashboard-bg-glow glow-one" />
      <div className="dashboard-bg-glow glow-two" />

      {/* MOBILE HEADER */}

      <header className="mobile-header">
        <Link to="/" className="dashboard-logo">
          <div className="dashboard-logo-icon">
            <BrainCircuit size={23} />
          </div>

          <span>
            Interview<span className="logo-highlight">AI</span>
          </span>
        </Link>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

      {/* MOBILE OVERLAY */}

      {mobileMenu && (
        <div
          className="mobile-overlay"
          onClick={closeMobileMenu}
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`dashboard-sidebar ${
          mobileMenu ? "sidebar-open" : ""
        }`}
      >
        <Link
          to="/"
          className="dashboard-logo desktop-logo"
          onClick={closeMobileMenu}
        >
          <div className="dashboard-logo-icon">
            <BrainCircuit size={25} />
          </div>

          <span>
            Interview<span className="logo-highlight">AI</span>
          </span>
        </Link>

        <div className="sidebar-section-title">
          WORKSPACE
        </div>

        <nav className="sidebar-navigation">

          {/* SIDEBAR NAVIGATION */}

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={closeMobileMenu}
                className={`sidebar-link ${
                  item.active ? "active" : ""
                }`}
              >
                <Icon size={19} />

                <span>{item.label}</span>

                {item.active && (
                  <span className="active-indicator" />
                )}
              </Link>
            );
          })}

          {/* INTERVIEW HISTORY */}

          <button
            type="button"
            className="sidebar-link"
            onClick={() => {
              closeMobileMenu();
              alert("Interview history is coming soon.");
            }}
          >
            <History size={19} />
            <span>Interview History</span>
          </button>

          {/* ANALYTICS */}

          <button
            type="button"
            className="sidebar-link"
            onClick={() => {
              closeMobileMenu();
              alert("Analytics is coming soon.");
            }}
          >
            <BarChart3 size={19} />
            <span>Analytics</span>
          </button>
        </nav>

        {/* USER PROFILE */}

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="sidebar-avatar">
              <User size={20} />
            </div>

            <div className="sidebar-user-info">
              <h4>{userName}</h4>
              <p>Interview Candidate</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="sidebar-logout"
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="dashboard-main">

        {/* TOPBAR */}

        <div className="dashboard-topbar">
          <div>
            <span className="dashboard-breadcrumb">
              Workspace
              <ChevronRight size={14} />
              Dashboard
            </span>

            <h1>Dashboard</h1>

            <p>
              Your personal AI interview preparation space.
            </p>
          </div>

          <div className="topbar-profile">
            <div className="profile-avatar">
              <User size={21} />
            </div>

            <div>
              <h4>{userName}</h4>
              <p>Verified Candidate</p>
            </div>

            <ShieldCheck
              size={19}
              className="verified-icon"
            />
          </div>
        </div>

        {/* WELCOME HERO */}

        <section className="dashboard-hero">
          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />

          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={15} />
              AI POWERED INTERVIEW PREPARATION
            </div>

            <h2>
              Welcome back,
              <br />
              <span>{userName}!</span>
            </h2>

            <p>
              Your next opportunity starts with preparation.
              Practice interviews, improve your answers, and
              build confidence with InterviewAI.
            </p>

            <button
              type="button"
              onClick={handleStartInterview}
              className="hero-button"
            >
              Start New Interview
              <ArrowRight size={19} />
            </button>
          </div>

          <div className="hero-illustration">
            <div className="hero-icon-circle">
              <BrainCircuit
                size={85}
                strokeWidth={1.2}
              />
            </div>

            <div className="floating-spark spark-one">
              <Sparkles size={22} />
            </div>

            <div className="floating-spark spark-two">
              <Target size={25} />
            </div>
          </div>
        </section>

        {/* STATISTICS */}

        <section className="dashboard-stats">
          <div className="section-heading">
            <div>
              <h2>Your Performance</h2>
              <p>
                Your interview preparation overview.
              </p>
            </div>

            <div className="section-label">
              <Zap size={14} />
              YOUR OVERVIEW
            </div>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  className="stat-card"
                  key={stat.label}
                >
                  <div className="stat-top">
                    <div className={`stat-icon ${stat.color}`}>
                      <Icon size={23} />
                    </div>

                    <span className="stat-note">
                      {stat.note}
                    </span>
                  </div>

                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* BOTTOM CONTENT */}

        <section className="dashboard-bottom">

          {/* RECENT INTERVIEWS */}

          <div className="dashboard-panel recent-panel">
            <div className="panel-heading">
              <div>
                <h2>Recent Interviews</h2>
                <p>Your latest interview activities.</p>
              </div>

              <div className="panel-heading-icon">
                <History size={20} />
              </div>
            </div>

            <div className="empty-interviews">
              <div className="empty-icon">
                <History size={30} />
              </div>

              <h3>No interviews yet</h3>

              <p>
                Your completed interviews will appear here.
                Start practicing to build your interview history.
              </p>

              <button
                type="button"
                onClick={handleStartInterview}
                className="empty-action"
              >
                Start your first interview
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* PREPARATION TIPS */}

          <div className="dashboard-panel preparation-panel">
            <div className="panel-heading">
              <div>
                <h2>Preparation Tip</h2>
                <p>Improve your interview answers.</p>
              </div>

              <div className="panel-heading-icon purple">
                <Sparkles size={20} />
              </div>
            </div>

            <div className="preparation-intro">
              Use the STAR method to structure your behavioral
              interview answers clearly.
            </div>

            <div className="star-list">
              {starMethod.map(
                ([letter, label, description]) => (
                  <div
                    className="star-item"
                    key={letter}
                  >
                    <div className="star-letter">
                      {letter}
                    </div>

                    <div>
                      <h4>{label}</h4>
                      <p>{description}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* QUICK ACTION */}

        <section className="quick-action">
          <div>
            <div className="quick-action-icon">
              <Mic size={22} />
            </div>

            <div>
              <h3>Ready for your next interview?</h3>
              <p>
                Take another step towards your dream career.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStartInterview}
          >
            Practice Now
            <ArrowRight size={17} />
          </button>
        </section>

        {/* FOOTER */}

        <footer className="dashboard-footer">
          © 2026 InterviewAI. Created by Ankan Pal.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
