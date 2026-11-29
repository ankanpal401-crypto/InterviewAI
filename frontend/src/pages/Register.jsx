
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  BrainCircuit,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import "./Register.css";

function Register() {
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Registration handler
  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Check empty fields
    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    // Check password length
    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    // Check bcrypt password byte limit
    if (new TextEncoder().encode(password).length > 72) {
      setError("Password must not exceed 72 bytes.");
      return;
    }

    // Check password confirmation
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      // Connect with Flask backend
      const response = await fetch(
        "https://interviewai-bjup.onrender.com/api/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: password,
          }),
        }
      );

      // Read backend response
      const data = await response.json();

      // Handle backend errors
      if (!response.ok || !data.success) {
        setError(data.message || "Registration failed. Please try again.");
        return;
      }

      // Registration successful
      setSuccess("Account created successfully!");

      alert("Account created successfully! Please log in.");

      // Navigate to login page
      navigate("/login");

    } catch (err) {
      console.error("Registration error:", err);

      setError(
        "Cannot connect to the server. Please check your backend."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <div className="register-glow glow-one"></div>
      <div className="register-glow glow-two"></div>

      <div className="register-container">

        {/* LEFT SIDE */}

        <div className="register-left">

          <Link to="/" className="register-logo">

            <div className="logo-icon">
              <BrainCircuit size={30} />
            </div>

            <span>
              Interview<span>AI</span>
            </span>

          </Link>

          <div className="register-left-content">

            <div className="register-badge">
              <Sparkles size={15} />

              <span>
                AI Powered Interview Preparation
              </span>
            </div>

            <h1>
              Your Next Big
              <br />
              Opportunity
              <br />
              <span>Starts Here.</span>
            </h1>

            <p>
              Practice smarter, improve your confidence, and
              prepare for your dream job with AI-powered
              interview experiences.
            </p>

            <div className="register-benefits">

              <div>
                <CheckCircle2 />
                <span>AI-powered mock interviews</span>
              </div>

              <div>
                <CheckCircle2 />
                <span>Personalized performance feedback</span>
              </div>

              <div>
                <CheckCircle2 />
                <span>Track your interview progress</span>
              </div>

            </div>

          </div>

          <div className="register-left-footer">
            © 2026 InterviewAI. All rights reserved.
          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="register-right">

          <div className="register-card">

            <div className="register-heading">

              <div className="mobile-logo">
                <BrainCircuit size={25} />
              </div>

              <span className="register-small-title">
                GET STARTED
              </span>

              <h2>Create Your Account</h2>

              <p>
                Join InterviewAI and start your journey.
              </p>

            </div>

            {/* ERROR MESSAGE */}

            {error && (
              <div className="register-error" role="alert">
                {error}
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {success && (
              <div className="register-success" role="status">
                {success}
              </div>
            )}

            {/* REGISTER FORM */}

            <form onSubmit={handleRegister}>

              {/* NAME */}

              <div className="register-field">

                <label htmlFor="register-name">
                  Full Name
                </label>

                <div className="register-input-wrapper">

                  <User size={19} />

                  <input
                    id="register-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                  />

                </div>

              </div>

              {/* EMAIL */}

              <div className="register-field">

                <label htmlFor="register-email">
                  Email Address
                </label>

                <div className="register-input-wrapper">

                  <Mail size={19} />

                  <input
                    id="register-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div className="register-field">

                <label htmlFor="register-password">
                  Password
                </label>

                <div className="register-input-wrapper">

                  <Lock size={19} />

                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>

                </div>

                <small>
                  Use at least 8 characters.
                </small>

              </div>

              {/* CONFIRM PASSWORD */}

              <div className="register-field">

                <label htmlFor="register-confirm-password">
                  Confirm Password
                </label>

                <div className="register-input-wrapper">

                  <Lock size={19} />

                  <input
                    id="register-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? <EyeOff /> : <Eye />}
                  </button>

                </div>

              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="register-submit"
              >

                {loading ? "Creating Account..." : "Create Account"}

                {!loading && <ArrowRight size={19} />}

              </button>

            </form>

            {/* SECURITY MESSAGE */}

            <div className="register-security">

              <ShieldCheck size={17} />

              Your password is securely protected.

            </div>

            {/* LOGIN LINK */}

            <div className="register-login">

              Already have an account?

              <Link to="/login">
                {" "}Sign In
              </Link>

            </div>

          </div>

          <Link to="/" className="register-home">
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;
