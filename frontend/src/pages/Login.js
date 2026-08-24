import React, {
  useState
} from "react";

import {
  FaUser,
  FaLock,
  FaBrain,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  loginUser
} from "../services/api";

import "../styles/Login.css";


function Login() {

  const navigate =
    useNavigate();


  // =====================================================
  // STATES
  // =====================================================

  const [
    showPassword,
    setShowPassword
  ] = useState(false);

  const [
    email,
    setEmail
  ] = useState("");

  const [
    password,
    setPassword
  ] = useState("");

  const [
    error,
    setError
  ] = useState("");

  const [
    success,
    setSuccess
  ] = useState("");

  const [
    loading,
    setLoading
  ] = useState(false);


  // =====================================================
  // LOGIN
  // =====================================================

  const handleLogin = async () => {

    // ===================================================
    // EMPTY FIELD
    // ===================================================

    if (
      email.trim() === "" ||
      password.trim() === ""
    ) {

      setSuccess("");

      setError(
        "⚠️ Please fill in all fields."
      );

      return;
    }


    // ===================================================
    // EMAIL VALIDATION
    // ===================================================

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (
      !emailPattern.test(
        email.trim()
      )
    ) {

      setSuccess("");

      setError(
        "⚠️ Please enter a valid email address."
      );

      return;
    }


    // ===================================================
    // PASSWORD VALIDATION
    // ===================================================

    if (
      password.length < 6
    ) {

      setSuccess("");

      setError(
        "⚠️ Password must be at least 6 characters."
      );

      return;
    }


    // ===================================================
    // START LOGIN
    // ===================================================

    try {

      setLoading(true);

      setError("");

      setSuccess("");


      // =================================================
      // IMPORTANT:
      // REMOVE OLD AUTHENTICATION BEFORE NEW LOGIN
      // =================================================

      localStorage.removeItem(
        "authToken"
      );

      localStorage.removeItem(
        "token"
      );

      localStorage.removeItem(
        "user"
      );


      // =================================================
      // LOGIN
      // =================================================

      const data =
        await loginUser(
          email.trim(),
          password
        );


      console.log(
        "Login response:",
        data
      );


      // =================================================
      // SAVE TOKEN
      // =================================================

      if (
        data?.token
      ) {

        localStorage.setItem(
          "authToken",
          data.token
        );

      }

      else {

        throw new Error(
          "Authentication token was not returned by the server."
        );

      }


      // =================================================
      // SAVE USER
      // =================================================

      if (
        data?.user
      ) {

        localStorage.setItem(
          "user",
          JSON.stringify(
            data.user
          )
        );
      }


      // =================================================
      // SUCCESS
      // =================================================

      setSuccess(
        "✅ Login successful!"
      );


      // =================================================
      // DASHBOARD
      // =================================================

      setTimeout(() => {

        navigate(
          "/dashboard",
          {
            replace: true,
          }
        );

      }, 500);


    } catch (error) {

      console.error(
        "Login Error:",
        error
      );


      setSuccess("");


      if (
        error.response?.data
      ) {

        const responseData =
          error.response.data;


        if (
          responseData.error
        ) {

          setError(
            `⚠️ ${responseData.error}`
          );

        }

        else if (
          responseData.detail
        ) {

          setError(
            `⚠️ ${responseData.detail}`
          );

        }

        else {

          setError(
            "⚠️ Invalid email or password."
          );
        }

      }

      else {

        setError(
          `⚠️ ${
            error.message ||
            "Unable to connect to the server."
          }`
        );
      }

    } finally {

      setLoading(false);
    }
  };


  // =====================================================
  // ENTER KEY
  // =====================================================

  const handleKeyDown =
    (event) => {

      if (
        event.key === "Enter" &&
        !loading
      ) {

        handleLogin();

      }
    };


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <div
      className="login-container"
    >

      {/* =================================================
          ANIMATED PARTICLES
      ================================================= */}

      <div className="particles">

        {Array.from(
          { length: 20 },
          (_, index) => (

            <span
              key={index}
            ></span>

          )
        )}

      </div>


      {/* =================================================
          LOGIN CARD
      ================================================= */}

      <div className="login-card">


        {/* =================================================
            LOGO
        ================================================= */}

        <div className="logo">

          <FaBrain
            className="brain-icon"
          />

        </div>


        {/* =================================================
            TITLE
        ================================================= */}

        <h1 className="app-title">

          AI Study Planner

        </h1>


        <div className="premium-label">

          Pro

        </div>


        <p className="subtitle">

          Welcome back! Login to continue.

        </p>


        {/* =================================================
            EMAIL
        ================================================= */}

        <div className="input-group mb-3">

          <span className="input-group-text">

            <FaUser />

          </span>


          <input
            type="email"
            className="form-control"
            placeholder="Enter your Email"
            value={email}
            onChange={(event) =>
              setEmail(
                event.target.value
              )
            }
            onKeyDown={
              handleKeyDown
            }
          />

        </div>


        {/* =================================================
            PASSWORD
        ================================================= */}

        <div className="input-group mb-3">

          <span className="input-group-text">

            <FaLock />

          </span>


          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            className="form-control"
            placeholder="Enter your Password"
            value={password}
            onChange={(event) =>
              setPassword(
                event.target.value
              )
            }
            onKeyDown={
              handleKeyDown
            }
          />


          <span
            className="input-group-text password-toggle"
            onClick={() =>
              setShowPassword(
                (previous) =>
                  !previous
              )
            }
          >

            {showPassword
              ? <FaEyeSlash />
              : <FaEye />
            }

          </span>

        </div>


        {/* =================================================
            ERROR
        ================================================= */}

        {error && (

          <p className="login-error">

            {error}

          </p>

        )}


        {/* =================================================
            SUCCESS
        ================================================= */}

        {success && (

          <p className="login-success">

            {success}

          </p>

        )}


        {/* =================================================
            LOGIN BUTTON
        ================================================= */}

        <button
          className="login-btn"
          onClick={
            handleLogin
          }
          disabled={
            loading
          }
        >

          {loading
            ? "⏳ Logging in..."
            : "🔐 Login"
          }

        </button>


        {/* =================================================
            REGISTER
        ================================================= */}

        <p className="register-text">

          Don't have an account?{" "}

          <Link
            to="/register"
          >

            Register

          </Link>

        </p>


      </div>

    </div>
  );
}


export default Login;