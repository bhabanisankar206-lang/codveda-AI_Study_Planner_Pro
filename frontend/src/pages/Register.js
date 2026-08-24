import "../styles/Register.css";

import React, { useState } from "react";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaBrain,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  registerUser,
  loginUser,
} from "../services/api";


function Register() {

  const navigate = useNavigate();


  // =====================================================
  // STATES
  // =====================================================

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  // =====================================================
  // REGISTER
  // =====================================================

  const handleRegister = async (event) => {

    event.preventDefault();

    setError("");
    setSuccess("");


    // ===================================================
    // EMPTY FIELD CHECK
    // ===================================================

    if (
      username.trim() === "" ||
      email.trim() === "" ||
      password.trim() === "" ||
      confirmPassword.trim() === ""
    ) {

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

      setError(
        "⚠️ Please enter a valid email address."
      );

      return;
    }


    // ===================================================
    // PASSWORD VALIDATION
    // ===================================================

    if (password.length < 6) {

      setError(
        "⚠️ Password must be at least 6 characters."
      );

      return;
    }


    // ===================================================
    // CONFIRM PASSWORD
    // ===================================================

    if (
      password !== confirmPassword
    ) {

      setError(
        "⚠️ Passwords do not match."
      );

      return;
    }


    // ===================================================
    // START REGISTRATION
    // ===================================================

    try {

      setLoading(true);


      // =================================================
      // IMPORTANT:
      // REMOVE PREVIOUS USER BEFORE CREATING NEW ACCOUNT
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
      // REGISTER NEW ACCOUNT
      // =================================================

      const data =
        await registerUser(
          username.trim(),
          email.trim(),
          password
        );


      console.log(
        "Registration response:",
        data
      );


      // =================================================
      // GET TOKEN FROM REGISTRATION RESPONSE
      // =================================================

      let token =
        data?.token;


      // =================================================
      // IF REGISTER API DOES NOT RETURN TOKEN,
      // LOGIN USING THE NEW ACCOUNT
      // =================================================

      if (!token) {

        const loginData =
          await loginUser(
            email.trim(),
            password
          );

        token =
          loginData?.token;

        if (!token) {

          throw new Error(
            "Account created, but authentication failed."
          );
        }

        // Save new user's information
        if (loginData?.user) {

          localStorage.setItem(
            "user",
            JSON.stringify(
              loginData.user
            )
          );
        }
      }


      // =================================================
      // SAVE NEW USER TOKEN
      // =================================================

      localStorage.setItem(
        "authToken",
        token
      );


      // =================================================
      // SAVE USER FROM REGISTER RESPONSE
      // =================================================

      if (
        data?.user &&
        !localStorage.getItem("user")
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

      setError("");

      setSuccess(
        "✅ Registration successful!"
      );


      // =================================================
      // GO TO DASHBOARD
      // =================================================

      setTimeout(() => {

        navigate(
          "/dashboard",
          {
            replace: true,
          }
        );

      }, 700);


    } catch (error) {

      console.error(
        "Registration error:",
        error.response?.data ||
        error.message
      );


      setSuccess("");


      // =================================================
      // BACKEND ERROR
      // =================================================

      if (
        error.response?.data
      ) {

        const backendError =
          error.response.data;


        if (
          backendError.error
        ) {

          setError(
            `⚠️ ${backendError.error}`
          );

        }

        else if (
          backendError.detail
        ) {

          setError(
            `⚠️ ${backendError.detail}`
          );

        }

        else if (
          typeof backendError ===
          "object"
        ) {

          const firstError =
            Object.values(
              backendError
            ).flat()[0];


          setError(
            `⚠️ ${
              firstError ||
              "Registration failed."
            }`
          );

        }

        else {

          setError(
            "⚠️ Registration failed. Please try again."
          );
        }

      }

      else {

        setError(
          `⚠️ ${
            error.message ||
            "Registration failed. Please try again."
          }`
        );
      }

    } finally {

      setLoading(false);
    }
  };


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <div className="login-container">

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
          REGISTER CARD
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

          Create your account

        </p>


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

          <div
            className="register-success"
          >

            {success}

          </div>

        )}


        <form
          onSubmit={
            handleRegister
          }
        >


          {/* =================================================
              USERNAME
          ================================================= */}

          <div className="input-group mb-3">

            <span className="input-group-text">

              <FaUser />

            </span>


            <input
              type="text"
              className="form-control"
              placeholder="Enter your Username"
              value={username}
              onChange={(event) =>
                setUsername(
                  event.target.value
                )
              }
            />

          </div>


          {/* =================================================
              EMAIL
          ================================================= */}

          <div className="input-group mb-3">

            <span className="input-group-text">

              <FaEnvelope />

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


          <p className="password-hint">

            Password must contain at least 6 characters.

          </p>


          {/* =================================================
              CONFIRM PASSWORD
          ================================================= */}

          <div className="input-group mb-3">

            <span className="input-group-text">

              <FaLock />

            </span>


            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              className="form-control"
              placeholder="Confirm your Password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(
                  event.target.value
                )
              }
            />


            <span
              className="input-group-text password-toggle"
              onClick={() =>
                setShowConfirmPassword(
                  (previous) =>
                    !previous
                )
              }
            >

              {showConfirmPassword
                ? <FaEyeSlash />
                : <FaEye />
              }

            </span>

          </div>


          {/* =================================================
              REGISTER BUTTON
          ================================================= */}

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >

            {loading
              ? "Creating Account..."
              : "🔐 Create Account"
            }

          </button>


        </form>


        {/* =================================================
            LOGIN LINK
        ================================================= */}

        <p className="register-text">

          Already have an account?{" "}

          <Link
            to="/login"
          >

            Login

          </Link>

        </p>


      </div>

    </div>
  );
}


export default Register;