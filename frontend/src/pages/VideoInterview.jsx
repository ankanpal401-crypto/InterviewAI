
import { useEffect, useRef, useState } from "react";
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  Sparkles,
  ShieldCheck,
  BrainCircuit,
  Monitor,
  Volume2,
  MessageSquare,
  Send,
  RotateCcw,
} from "lucide-react";

import "./VideoInterview.css";

const questions = [
  "Hello! Welcome to your interview. Can you tell me about yourself?",
  "Why do you want to become a software developer?",
  "Which programming language are you most comfortable with and why?",
  "Can you explain one project you have developed?",
  "What are your strengths and weaknesses?",
];

function VideoInterview() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recognitionRef = useRef(null);
  const answerRef = useRef("");

  const [cameraOn, setCameraOn] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[questionIndex];

  // Keep answer state and ref synchronized
  const updateAnswer = (value) => {
    answerRef.current = value;
    setAnswer(value);
  };

  // CAMERA
  const startCamera = async () => {
    setError("");

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera is not supported.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setCameraOn(true);
    } catch (err) {
      console.error("Camera error:", err);
      setError(
        "Camera access failed. Please allow camera permission in your browser."
      );
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraOn(false);
  };

  // ROBOT VOICE
  const speakQuestion = (question) => {
    if (!("speechSynthesis" in window)) {
      setError("Your browser does not support robot voice.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(question);

    speech.lang = "en-IN";
    speech.rate = 0.95;
    speech.pitch = 1.1;
    speech.volume = 1;

    speech.onstart = () => setSpeaking(true);
    speech.onend = () => setSpeaking(false);
    speech.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(speech);
  };

  // MICROPHONE SPEECH RECOGNITION
  const startListening = () => {
    setError("");

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech recognition is unavailable. Please try Google Chrome.");
      return;
    }

    if (listening) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";

      for (let i = 0; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalText += transcript + " ";
        } else {
          interimText += transcript;
        }
      }

      const newAnswer = [
        answerRef.current,
        finalText.trim(),
        interimText.trim(),
      ]
        .filter(Boolean)
        .join(" ");

      // Show recognized speech in the answer box.
      // Final transcript is committed when recognition ends.
      updateAnswer(newAnswer);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);

      if (event.error !== "no-speech" && event.error !== "aborted") {
        setError("Microphone recognition failed. Please try again.");
      }

      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };

    try {
      recognition.start();
    } catch (err) {
      console.error("Microphone start error:", err);
      setError("Unable to start microphone. Please try again.");
      setListening(false);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    setListening(false);
  };

  // START INTERVIEW
  const startInterview = () => {
    stopListening();

    window.speechSynthesis?.cancel();

    updateAnswer("");
    setQuestionIndex(0);
    setFinished(false);
    setInterviewStarted(true);
    setSpeaking(false);
    setError("");

    speakQuestion(questions[0]);
  };

  // SUBMIT ANSWER
  const submitAnswer = () => {
    if (!answerRef.current.trim()) {
      setError("Please provide your answer first.");
      return;
    }

    stopListening();
    window.speechSynthesis?.cancel();

    setSpeaking(false);
    setError("");
    updateAnswer("");

    if (questionIndex < questions.length - 1) {
      const nextIndex = questionIndex + 1;

      setQuestionIndex(nextIndex);

      window.setTimeout(() => {
        speakQuestion(questions[nextIndex]);
      }, 400);
    } else {
      setInterviewStarted(false);
      setFinished(true);

      speakQuestion(
        "Thank you for completing your interview. Your practice session is finished."
      );
    }
  };

  // END SESSION
  const endSession = () => {
    stopListening();
    stopCamera();

    window.speechSynthesis?.cancel();

    setSpeaking(false);
    setInterviewStarted(false);
    setFinished(false);
    setQuestionIndex(0);
    updateAnswer("");
    setError("");
  };

  // CLEANUP
  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      recognitionRef.current?.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);

  return (
    <main className="interview-studio">
      <div className="studio-glow studio-glow-one"></div>
      <div className="studio-glow studio-glow-two"></div>
      <div className="studio-grid"></div>

      {/* HEADER */}
      <header className="studio-header">
        <div className="studio-brand">
          <div className="brand-icon">
            <BrainCircuit size={25} />
          </div>

          <div>
            <h1>
              Interview<span>AI</span>
            </h1>
            <p>AI VIDEO INTERVIEW STUDIO</p>
          </div>
        </div>

        <div className="header-right">
          <div className="secure-status">
            <ShieldCheck size={15} />
            Private Session
          </div>

          <div className="connection-status">
            <span className="connection-dot"></span>
            System Ready
          </div>
        </div>
      </header>

      <section className="studio-content">
        {/* PAGE HEADING */}
        <div className="studio-heading">
          <div>
            <span className="eyebrow">
              <Sparkles size={14} />
              AI POWERED INTERVIEW PRACTICE
            </span>

            <h2>
              Your personal <span>AI interviewer.</span>
            </h2>

            <p>
              Talk with your AI robot and practice your interview skills.
            </p>
          </div>

          <div className="session-tag">
            <span className="connection-dot"></span>
            {finished ? "INTERVIEW COMPLETED" : "INTERVIEW STUDIO"}
          </div>
        </div>

        <div className="studio-layout">
          {/* CANDIDATE CAMERA */}
          <section className="candidate-panel">
            <div className="panel-topbar">
              <div className="panel-label">
                <Monitor size={17} />
                YOUR CAMERA
              </div>

              <div className={`camera-status ${cameraOn ? "active" : ""}`}>
                <span></span>
                {cameraOn ? "CAMERA ON" : "CAMERA OFF"}
              </div>
            </div>

            <div className={`camera-screen ${cameraOn ? "camera-active" : ""}`}>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
              />

              {!cameraOn && (
                <div className="camera-placeholder">
                  <div className="camera-placeholder-icon">
                    <VideoOff size={35} />
                  </div>

                  <h3>Your video space</h3>
                  <p>Your camera preview will appear here.</p>

                  <button
                    className="enable-camera-btn"
                    onClick={startCamera}
                  >
                    <Video size={17} />
                    Enable Camera
                  </button>
                </div>
              )}

              {cameraOn && (
                <div className="video-overlay-label">
                  <span className="live-indicator"></span>
                  YOU
                </div>
              )}
            </div>

            <div className="camera-footer">
              <div className="camera-footer-info">
                <span className="footer-blue-dot"></span>
                {cameraOn ? "Camera connected" : "Waiting for camera"}
              </div>

              <span className="camera-resolution">
                HD VIDEO STUDIO
              </span>
            </div>
          </section>

          {/* AI ROBOT PANEL */}
          <aside className="ai-panel">
            <div className="ai-panel-top">
              <div className="ai-label">
                <Sparkles size={16} />
                AI ROBOT INTERVIEWER
              </div>

              <span className="ai-version">AI CORE</span>
            </div>

            {/* UNIQUE CSS ROBOT */}
            <div
              className={`ai-visual-area ${
                speaking ? "robot-speaking" : ""
              } ${listening ? "robot-listening" : ""}`}
            >
              <div className="ai-orbit orbit-one"></div>
              <div className="ai-orbit orbit-two"></div>
              <div className="ai-orbit orbit-three"></div>

              <div className="unique-robot">
                <div className="robot-halo"></div>

                {/* ANTENNA */}
                <div className="unique-antenna">
                  <span></span>
                </div>

                {/* HEAD */}
                <div className="unique-head">
                  <div className="unique-ear ear-left"></div>
                  <div className="unique-ear ear-right"></div>

                  <div className="unique-face">
                    <div className="unique-eyebrows">
                      <span></span>
                      <span></span>
                    </div>

                    <div className="unique-eyes">
                      <span></span>
                      <span></span>
                    </div>

                    <div className="unique-nose"></div>

                    <div className="unique-mouth">
                      <span></span>
                    </div>
                  </div>
                </div>

                {/* NECK */}
                <div className="unique-neck"></div>

                {/* BODY */}
                <div className="unique-body">
                  <div className="unique-shoulder shoulder-left"></div>
                  <div className="unique-shoulder shoulder-right"></div>

                  <div className="unique-chest">
                    <BrainCircuit size={25} />
                  </div>

                  <div className="unique-body-line"></div>
                </div>
              </div>

              <div className="ai-core-caption">
                <span className="ai-core-dot"></span>

                {speaking
                  ? "AI INTERVIEWER SPEAKING"
                  : listening
                  ? "LISTENING TO YOU"
                  : "AI INTERVIEWER READY"}
              </div>
            </div>

            <div className="ai-information">
              <h3>Hello, candidate!</h3>

              <p>
                I am your AI interviewer. I will ask you questions
                and listen to your answers.
              </p>
            </div>

            {/* QUESTION */}
            <div className="ai-question-box">
              <div className="ai-question-heading">
                <MessageSquare size={16} />
                INTERVIEW QUESTION
              </div>

              {finished ? (
                <h4>Interview completed. Well done!</h4>
              ) : (
                <>
                  <span className="question-count">
                    Question {questionIndex + 1} of {questions.length}
                  </span>

                  <h4>
                    {interviewStarted
                      ? currentQuestion
                      : "Start your interview to hear your first question."}
                  </h4>
                </>
              )}
            </div>

            {/* AI FEATURES */}
            <div className="ai-feature-list">
              <div className="ai-feature">
                <div className="feature-icon">
                  <Volume2 size={17} />
                </div>

                <div>
                  <h4>Robot voice</h4>
                  <p>Speaks questions aloud</p>
                </div>
              </div>

              <div className="ai-feature">
                <div className="feature-icon">
                  <BrainCircuit size={17} />
                </div>

                <div>
                  <h4>Interview engine</h4>
                  <p>Demo questions for now</p>
                </div>
              </div>
            </div>

            <div className="ai-panel-footer">
              POWERED BY INTERVIEWAI
              <span className="ai-footer-line"></span>
            </div>
          </aside>
        </div>

        {/* ANSWER SECTION */}
        <section className="answer-section">
          <div className="answer-heading">
            <div>
              <h3>Your answer</h3>
              <p>
                Speak into your microphone or type your answer.
              </p>
            </div>

            <span className={listening ? "listening-status" : "answer-status"}>
              {listening ? "LISTENING..." : "VOICE INPUT"}
            </span>
          </div>

          <textarea
            value={answer}
            onChange={(e) => updateAnswer(e.target.value)}
            placeholder="Your spoken answer will appear here..."
            rows={4}
            disabled={!interviewStarted || finished}
          />

          <div className="answer-actions">
            <button
              className={`control-btn ${listening ? "control-muted" : ""}`}
              onClick={listening ? stopListening : startListening}
              disabled={!interviewStarted || finished}
            >
              {listening ? <MicOff size={18} /> : <Mic size={18} />}
              {listening ? "Stop Listening" : "Start Speaking"}
            </button>

            <button
              className="control-btn"
              onClick={() => speakQuestion(currentQuestion)}
              disabled={!interviewStarted || finished}
            >
              <Volume2 size={18} />
              Repeat Question
            </button>

            <button
              className="submit-answer-btn"
              onClick={submitAnswer}
              disabled={!interviewStarted || finished}
            >
              <Send size={17} />
              Submit Answer
            </button>
          </div>
        </section>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="studio-error">
            <span>!</span>
            {error}
          </div>
        )}

        {/* SESSION CONTROLS */}
        <section className="control-section">
          <div className="control-info">
            <span className="control-info-title">
              SESSION CONTROLS
            </span>

            <span className="control-info-subtitle">
              Manage your interview session
            </span>
          </div>

          <div className="control-buttons">
            <button
              className={`control-btn ${cameraOn ? "control-selected" : ""}`}
              onClick={cameraOn ? stopCamera : startCamera}
            >
              {cameraOn ? <VideoOff size={19} /> : <Video size={19} />}
              <span>{cameraOn ? "Stop Camera" : "Start Camera"}</span>
            </button>

            <button
              className="control-btn"
              onClick={startInterview}
              disabled={interviewStarted}
            >
              <Sparkles size={19} />
              <span>Start Interview</span>
            </button>

            <button
              className="control-btn"
              onClick={startInterview}
            >
              <RotateCcw size={19} />
              <span>Restart Interview</span>
            </button>

            <button
              className="control-btn end-session-btn"
              onClick={endSession}
            >
              <PhoneOff size={19} />
              <span>End Session</span>
            </button>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="studio-footer">
          <div>
            <ShieldCheck size={15} />
            Camera preview stays in your browser.
          </div>

          <span>
            INTERVIEWAI • SMARTER INTERVIEW PRACTICE
          </span>
        </footer>
      </section>
    </main>
  );
}
export default VideoInterview;
