import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// Pages
import Feed from "./pages/feed";
import Profile from "./components/profile";
import Register from "./pages/Register";
import Login from "./pages/Login";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem("token");
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Authenticated Route (for login/register pages)
const AuthRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem("token");
  return !isAuthenticated ? children : <Navigate to="/feed" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Root route */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Auth Pages */}
        <Route
          path="/login"
          element={
            <AuthRoute>
              <Login />
            </AuthRoute>
          }
        />
        <Route
          path="/register"
          element={
            <AuthRoute>
              <Register />
            </AuthRoute>
          }
        />

        {/* Protected Pages */}
        <Route
          path="/feed"
          element={
            <ProtectedRoute>
              <Feed />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
