import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaBrain } from "react-icons/fa";
import "../styles/SplashScreen.css";

function SplashScreen() {
    const navigate = useNavigate();

useEffect(() => {
    const timer = setTimeout(() => {
        navigate("/login");
    }, 2000);

    return () => clearTimeout(timer);
}, [navigate]);

  return (
    <div className="splash-container">

      <div className="splash-card">

        <FaBrain className="splash-brain"/>

        <h1>AI Study Planner Pro</h1>

        <p>Your Smart Learning Companion</p>

        <div className="loader">
            <div className="loader-bar"></div>
        </div>

      </div>

    </div>
  );
}

export default SplashScreen;