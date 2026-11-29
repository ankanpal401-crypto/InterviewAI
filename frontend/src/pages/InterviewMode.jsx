
import { useNavigate } from "react-router-dom";
import {
  BrainCircuit,
  Video,
  FileText,
  ArrowRight,
  ArrowLeft,
  Mic,
  MessageSquareText,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import "./InterviewMode.css";

function InterviewMode() {
  const navigate = useNavigate();

  const chooseMode = (mode) => {
    localStorage.setItem("interviewMode", mode);

    navigate("/interview/setup", {
      state: { mode },
    });
  };

  return (
    <main className="mode-page">
      <div className="mode-glow mode-glow-one"></div>
      <div className="mode-glow mode-glow-two"></div>

      <header className="mode-navbar">
        <div className="mode-brand">
          <div className="mode-brand-icon">
            <BrainCircuit size={25} />
          </div>
          <div>
            <h2>Interview<span>AI</span></h2>
            <p>SMART INTERVIEW PRACTICE</p>
          </div>
        </div>

        <button
          className="mode-back-btn"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={17} />
          Back
        </button>
      </header>

      <section className="mode-container">
        <div className="mode-heading">
          <div className="mode-badge">
            <Sparkles size={15} />
            PERSONALIZED PRACTICE
          </div>

          <h1>
            Choose Your <span>Interview Mode</span>
          </h1>

          <p>
            Select the way you want to practice.
            Your AI interview experience starts here.
          </p>
        </div>

        <div className="mode-cards">

          {/* Video Interview */}
          <article className="mode-card video-mode">
            <div className="mode-card-top">
              <div className="mode-card-icon video-icon">
                <Video size={30} />
              </div>
              <span className="mode-tag">VOICE + CAMERA</span>
            </div>

            <h2>Video Interview</h2>

            <p className="mode-description">
              Practice speaking in an interview environment
              with your camera and microphone.
            </p>

            <div className="mode-features">
              <div>
                <CheckCircle2 size={17} />
                Camera and microphone
              </div>
              <div>
                <CheckCircle2 size={17} />
                Spoken answers
              </div>
              <div>
                <CheckCircle2 size={17} />
                AI feedback and evaluation
              </div>
            </div>

            <button
              className="mode-select-btn video-select-btn"
              onClick={() => chooseMode("Video")}
            >
              Choose Video Interview
              <ArrowRight size={19} />
            </button>
          </article>

          {/* Written Interview */}
          <article className="mode-card written-mode">
            <div className="mode-card-top">
              <div className="mode-card-icon written-icon">
                <FileText size={30} />
              </div>
              <span className="mode-tag">TEXT BASED</span>
            </div>

            <h2>Written Interview</h2>

            <p className="mode-description">
              Practice answering interview questions by typing
              your responses.
            </p>

            <div className="mode-features">
              <div>
                <CheckCircle2 size={17} />
                Questions displayed on screen
              </div>
              <div>
                <CheckCircle2 size={17} />
                Type and submit answers
              </div>
              <div>
                <CheckCircle2 size={17} />
                AI feedback and evaluation
              </div>
            </div>

            <button
              className="mode-select-btn written-select-btn"
              onClick={() => chooseMode("Written")}
            >
              Choose Written Interview
              <ArrowRight size={19} />
            </button>
          </article>

        </div>

        <div className="mode-footer">
          <div>
            <Mic size={16} />
            Video practice
          </div>
          <span className="mode-footer-dot"></span>
          <div>
            <MessageSquareText size={16} />
            Written practice
          </div>
        </div>
      </section>
    </main>
  );
}

export default InterviewMode;
