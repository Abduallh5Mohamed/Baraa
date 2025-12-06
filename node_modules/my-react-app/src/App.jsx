import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import TopNavbar from "./components/TopNavbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import HRDashboard from "./pages/HRDashboard.jsx";
import MatchedCandidates from "./pages/MatchedCandidates.jsx";
import Skills from "./pages/Skills.jsx";
import Jobs from "./pages/Jobs.jsx";
import Learning from "./pages/Learning.jsx";
import Interview from "./pages/Interview.jsx";
import Profile from "./pages/Profile.jsx";

// Protected Route Component (DEV MODE: auth checks disabled)
const ProtectedRoute = ({ children }) => {
  return children;
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Landing Page */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />

        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ========== EMPLOYEE ROUTES ========== */}
        <Route
          path="/employee/dashboard"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/profile"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/jobs"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <Jobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/skills"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <Skills />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/learning"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <Learning />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/interview"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <Interview />
            </ProtectedRoute>
          }
        />

        {/* ========== HR ROUTES ========== */}
        <Route
          path="/hr/dashboard"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <HRDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/matched-candidates"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <MatchedCandidates />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/profile"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/jobs"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <Jobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/skills"
          element={
            <ProtectedRoute>
              <TopNavbar />
              <Skills />
            </ProtectedRoute>
          }
        />

        {/* Redirect old routes to new structure */}
        <Route path="/dashboard" element={<Navigate to="/employee/dashboard" replace />} />
        <Route path="/hr-dashboard" element={<Navigate to="/hr/dashboard" replace />} />
        <Route path="/profile" element={<Navigate to="/employee/profile" replace />} />
        <Route path="/jobs" element={<Navigate to="/employee/jobs" replace />} />
        <Route path="/skills" element={<Navigate to="/employee/skills" replace />} />
        <Route path="/learning" element={<Navigate to="/employee/learning" replace />} />
        <Route path="/interview" element={<Navigate to="/employee/interview" replace />} />
      </Routes>
    </Router>
  );
}
