
import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import InterviewSetup from "./pages/InterviewSetup";
import InterviewRoom from "./pages/InterviewRoom";
import InterviewResult from "./pages/InterviewResult";

import InterviewMode from "./pages/InterviewMode";
import VideoInterview from "./pages/VideoInterview";
import WrittenInterview from "./pages/WrittenInterview";

function App() {
  return (
    <Routes>
      {/* MAIN PAGES */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />

      {/* INTERVIEW MODE SELECTION */}
      <Route
        path="/practice-interview"
        element={<InterviewMode />}
      />

      {/* INTERVIEW SETUP */}
      <Route
        path="/interview/setup"
        element={<InterviewSetup />}
      />

      {/* VIDEO INTERVIEW */}
      <Route
        path="/video-interview"
        element={<VideoInterview />}
      />

      {/* WRITTEN INTERVIEW */}
      <Route
        path="/written-interview"
        element={<WrittenInterview />}
      />

      {/* EXISTING INTERVIEW PAGES */}
      <Route
        path="/interview"
        element={<InterviewSetup />}
      />

      <Route
        path="/interview/room"
        element={<InterviewRoom />}
      />

      <Route
        path="/interview/result"
        element={<InterviewResult />}
      />
    </Routes>
  );
}

export default App;
