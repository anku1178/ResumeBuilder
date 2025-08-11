 "use client"

import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import ResumeBuilder from "./components/ResumeBuilder";
import { auth } from "./components/firebase";

// Pages to add:
// - LoginPage: full-page login UI at /login
// - ProfilePage: user profile UI at /profile
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Persist auth session
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar user={user} setUser={setUser} />

      <div className="pt-16">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage onLoginSuccess={() => navigate("/profile")} />} />
          <Route path="/profile" element={<ProfilePage user={user} />} />
          <Route path="/builder" element={user ? <ResumeBuilder /> : <LoginPage onLoginSuccess={() => navigate("/builder")} />} />
        </Routes>
      </div>
    </div>
  );
}

export default App
