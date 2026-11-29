
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  BrainCircuit,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    // Validate fields
    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      // Connect with Flask backend
      const response = await fetch(
        "https://interviewai-bjup.onrender.com/api/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      // Handle backend errors
      if (!response.ok || !data.success) {
        setError(data.message || "Invalid email or password.");
        return;
      }

      // Validate login response
      if (!data.token || !data.user) {
        setError("Invalid server response. Please try again.");
        return;
      }

      // Store authentication information
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Navigate to dashboard
      navigate("/dashboard", { replace: true });

    } catch (err) {
      console.error("Login error:", err);

      setError(
        "Cannot connect to the server. Please check your backend."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">

      <div className="login-orb login-orb-one" />
      <div className="login-orb login-orb-two" />
      <div className="login-grid" />

      <Link to="/" className="login-home-link">
        <span>←</span> Back to Home
      </Link>

      <section className="login-layout">

        {/* LEFT SIDE */}

        <div className="login-intro">

          <div className="login-eyebrow">
            <Sparkles size={15} />
            YOUR NEXT OPPORTUNITY STARTS HERE
          </div>

          <h1>
            Prepare smarter.
            <br />
            <span>Interview better.</span>
          </h1>

          <p className="login-intro-text">
            Build confidence, practice your answers, and get ready
            to take the next step in your career with InterviewAI.
          </p>

          <div className="login-feature">

            <div className="login-feature-icon">
              <BrainCircuit size={22} />
            </div>

            <div>
              <h3>AI-powered preparation</h3>
              <p>
                Practice in a focused interview environment.
              </p>
            </div>

          </div>

          <div className="login-feature">

            <div className="login-feature-icon">
              <Zap size={22} />
            </div>

            <div>
              <h3>Learn at your own pace</h3>
              <p>
                Build your interview skills one session at a time.
              </p>
            </div>

          </div>

          <div className="login-decoration">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="login-card">

          <Link to="/" className="login-brand">

            <span className="login-brand-icon">
              <BrainCircuit size={27} />
            </span>

            <span>
              Interview<span className="brand-highlight">AI</span>
            </span>

          </Link>

          <div className="login-card-heading">

            <span className="login-small-label">
              WELCOME BACK
            </span>

            <h2>Sign in to your account</h2>

            <p>
              Continue your interview preparation journey.
            </p>

          </div>

          {/* ERROR MESSAGE */}

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          {/* LOGIN FORM */}

          <form onSubmit={handleLogin} className="login-form">

            {/* EMAIL */}

            <div className="login-field">

              <label htmlFor="login-email">
                Email address
              </label>

              <div className="login-input-wrap">

                <Mail size={19} />

                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div className="login-field">

              <label htmlFor="login-password">
                Password
              </label>

              <div className="login-input-wrap">

                <Lock size={19} />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

            </div>

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="login-submit"
            >

              {loading ? "Signing In..." : "Sign In"}

              {!loading && <ArrowRight size={19} />}

            </button>

          </form>

          {/* SECURITY */}

          <div className="login-security">

            <ShieldCheck size={17} />

            Your account is protected with secure authentication.

          </div>

          {/* REGISTER LINK */}

          <div className="login-divider">
            <span />
            <p>NEW TO INTERVIEWAI?</p>
            <span />
          </div>

          <Link to="/register" className="login-register">

            Create your account

            <ArrowRight size={17} />

          </Link>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="login-footer">

        <span>© 2026 InterviewAI</span>

        <span>Practice. Improve. Succeed.</span>

      </footer>

    </main>
  );
}

export default Login;
