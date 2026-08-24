import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

import {
  FaBrain,
  FaBookOpen,
  FaTasks,
  FaClock,
  FaChevronLeft,
  FaChevronRight,
  FaCalendarAlt,
  FaBell,
  FaTrash,
} from "react-icons/fa";

import "../styles/Dashboard.css";

function Dashboard() {
  // =====================================================
  // API CONFIGURATION
  // =====================================================

  const API_BASE_URL = "http://127.0.0.1:8000";

  // =====================================================
  // AUTHENTICATION
  // =====================================================

  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // =====================================================
  // USER DATA LOADING
  // =====================================================

  const [dataLoaded, setDataLoaded] = useState(false);

  // =====================================================
  // SELECTED DATE
  // =====================================================

  const getLocalDateString = (date = new Date()) => {
    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const getTodayString = () => {
    return getLocalDateString(new Date());
  };

  const parseDate = (dateString) => {
    return new Date(`${dateString}T00:00:00`);
  };

  const [selectedDate, setSelectedDate] = useState(
    getTodayString()
  );

  // =====================================================
  // STUDY SESSIONS
  // =====================================================

  const [sessions, setSessions] = useState([]);

  const [showSessionForm, setShowSessionForm] = useState(false);

  const [sessionSubject, setSessionSubject] = useState("");

  const [sessionStart, setSessionStart] = useState("");

  const [sessionEnd, setSessionEnd] = useState("");

  // =====================================================
  // TASKS
  // =====================================================

  const [tasks, setTasks] = useState([]);

  const [newTask, setNewTask] = useState("");

  const [taskDueDate, setTaskDueDate] = useState(
    getTodayString()
  );

  // =====================================================
  // AI STUDY PLANNER
  // =====================================================

  const [showAIPlanner, setShowAIPlanner] = useState(false);

  const [aiPlan, setAIPlan] = useState([]);

  const [aiSubject, setAISubject] = useState("");

  const [aiHours, setAIHours] = useState(2);

  const [aiDays, setAIDays] = useState(7);

  const [aiLoading, setAILoading] = useState(false);

  // =====================================================
  // FOCUS TIMER
  // =====================================================

  const [focusMinutes, setFocusMinutes] = useState(25);

  const [timeLeft, setTimeLeft] = useState(25 * 60);

  const [isRunning, setIsRunning] = useState(false);

  const [focusSeconds, setFocusSeconds] = useState(0);

  // =====================================================
  // AUTHENTICATE CURRENT USER
  // =====================================================

  useEffect(() => {
    const token =
      localStorage.getItem("authToken") ||
      localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    axios
      .get(`${API_BASE_URL}/api/accounts/me/`, {
        headers: {
          Authorization: `Token ${token}`,
        },
      })
      .then((response) => {
        console.log("Current user:", response.data);

        setCurrentUser(response.data);

        setAuthLoading(false);
      })
      .catch((error) => {
        console.error(
          "Dashboard authentication error:",
          error.response?.data || error.message
        );

        localStorage.removeItem("authToken");
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "/login";
      });
  }, []);

  // =====================================================
  // LOAD DATA FOR CURRENT USER ONLY
  // =====================================================

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    /*
      IMPORTANT:

      Every user gets different localStorage keys.

      Example:

      User ID 1:
      studySessions_user_1
      studyTasks_user_1

      User ID 2:
      studySessions_user_2
      studyTasks_user_2
    */

    const userId =
      currentUser.id ||
      currentUser.pk ||
      currentUser.username ||
      currentUser.email;

    if (!userId) {
      console.error(
        "Unable to identify current user."
      );

      return;
    }

    const sessionsKey =
      `studySessions_user_${userId}`;

    const tasksKey =
      `studyTasks_user_${userId}`;

    console.log(
      "Loading dashboard data for user:",
      userId
    );

    console.log(
      "Sessions key:",
      sessionsKey
    );

    console.log(
      "Tasks key:",
      tasksKey
    );

    try {
      const savedSessions =
        localStorage.getItem(
          sessionsKey
        );

      const savedTasks =
        localStorage.getItem(
          tasksKey
        );

      setSessions(
        savedSessions
          ? JSON.parse(savedSessions)
          : []
      );

      setTasks(
        savedTasks
          ? JSON.parse(savedTasks)
          : []
      );

      setDataLoaded(true);
    } catch (error) {
      console.error(
        "Error loading user dashboard data:",
        error
      );

      setSessions([]);

      setTasks([]);

      setDataLoaded(true);
    }
  }, [currentUser]);

  // =====================================================
  // SAVE CURRENT USER SESSIONS
  // =====================================================

  useEffect(() => {
    if (!currentUser || !dataLoaded) {
      return;
    }

    const userId =
      currentUser.id ||
      currentUser.pk ||
      currentUser.username ||
      currentUser.email;

    if (!userId) {
      return;
    }

    const sessionsKey =
      `studySessions_user_${userId}`;

    localStorage.setItem(
      sessionsKey,
      JSON.stringify(sessions)
    );
  }, [
    sessions,
    currentUser,
    dataLoaded,
  ]);

  // =====================================================
  // SAVE CURRENT USER TASKS
  // =====================================================

  useEffect(() => {
    if (!currentUser || !dataLoaded) {
      return;
    }

    const userId =
      currentUser.id ||
      currentUser.pk ||
      currentUser.username ||
      currentUser.email;

    if (!userId) {
      return;
    }

    const tasksKey =
      `studyTasks_user_${userId}`;

    localStorage.setItem(
      tasksKey,
      JSON.stringify(tasks)
    );
  }, [
    tasks,
    currentUser,
    dataLoaded,
  ]);

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = async () => {
    const token =
      localStorage.getItem("authToken") ||
      localStorage.getItem("token");

    try {
      if (token) {
        await axios.post(
          `${API_BASE_URL}/api/accounts/logout/`,
          {},
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );
      }
    } catch (error) {
      console.error(
        "Logout error:",
        error.response?.data || error.message
      );
    } finally {
      localStorage.removeItem("authToken");
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      setCurrentUser(null);

      window.location.href = "/login";
    }
  };

  // =====================================================
  // DATE HELPERS
  // =====================================================

  const formatFullDate = (dateString) => {
    return parseDate(dateString).toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  const formatShortDate = (dateString) => {
    return parseDate(dateString).toLocaleDateString(
      "en-US",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  const getRelativeDateLabel = (dateString) => {
    const today = parseDate(
      getTodayString()
    );

    const selected = parseDate(
      dateString
    );

    const difference = Math.round(
      (
        selected.getTime() -
        today.getTime()
      ) /
        (1000 * 60 * 60 * 24)
    );

    if (difference === 0) {
      return "Today";
    }

    if (difference === 1) {
      return "Tomorrow";
    }

    if (difference === -1) {
      return "Yesterday";
    }

    return formatShortDate(dateString);
  };

  const getDaysDifference = (dateString) => {
    const today = parseDate(
      getTodayString()
    );

    const date = parseDate(
      dateString
    );

    return Math.round(
      (
        date.getTime() -
        today.getTime()
      ) /
        (1000 * 60 * 60 * 24)
    );
  };

  const getTimeInMinutes = (
    timeString
  ) => {
    if (!timeString) {
      return 0;
    }

    const [
      hours,
      minutes,
    ] = timeString
      .split(":")
      .map(Number);

    return (
      hours * 60 + minutes
    );
  };

  const formatTime = (
    timeString
  ) => {
    if (!timeString) {
      return "";
    }

    const [
      hours,
      minutes,
    ] = timeString
      .split(":")
      .map(Number);

    const date = new Date();

    date.setHours(
      hours,
      minutes,
      0,
      0
    );

    return date.toLocaleTimeString(
      "en-US",
      {
        hour: "numeric",
        minute: "2-digit",
      }
    );
  };

  // =====================================================
  // TIMER
  // =====================================================

  useEffect(() => {
    let timer;

    if (
      isRunning &&
      timeLeft > 0
    ) {
      timer = setInterval(() => {
        setTimeLeft(
          (previous) =>
            previous - 1
        );

        setFocusSeconds(
          (previous) =>
            previous + 1
        );
      }, 1000);
    }

    if (timeLeft === 0) {
      setIsRunning(false);
    }

    return () => {
      clearInterval(timer);
    };
  }, [
    isRunning,
    timeLeft,
  ]);

  // =====================================================
  // TIMER VALUES
  // =====================================================

  const timerMinutes =
    Math.floor(
      timeLeft / 60
    );

  const timerSeconds =
    timeLeft % 60;

  const setFocusDuration = (
    minutes
  ) => {
    const value =
      Number(minutes);

    if (
      !Number.isFinite(value) ||
      value < 1 ||
      value > 180
    ) {
      return;
    }

    setFocusMinutes(value);

    setTimeLeft(
      value * 60
    );

    setFocusSeconds(0);

    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);

    setTimeLeft(
      focusMinutes * 60
    );

    setFocusSeconds(0);
  };

  // =====================================================
  // SELECTED DATE SESSIONS
  // =====================================================

  const selectedDateSessions =
    useMemo(() => {
      return sessions.filter(
        (session) =>
          session.date ===
          selectedDate
      );
    }, [
      sessions,
      selectedDate,
    ]);

  const totalSessions =
    selectedDateSessions.length;

  const completedSessions =
    selectedDateSessions.filter(
      (session) =>
        session.completed
    ).length;

  const progress =
    totalSessions === 0
      ? 0
      : Math.round(
          (
            completedSessions /
            totalSessions
          ) * 100
        );

  // =====================================================
  // TASK CALCULATIONS
  // =====================================================

  const completedTasks =
    tasks.filter(
      (task) =>
        task.completed
    ).length;

  // =====================================================
  // OVERALL 7-DAY PROGRESS
  // =====================================================

  const overallProgressData =
    useMemo(() => {
      const days = [];

      for (
        let index = 6;
        index >= 0;
        index--
      ) {
        const date =
          parseDate(
            getTodayString()
          );

        date.setDate(
          date.getDate() -
            index
        );

        const dateString =
          getLocalDateString(
            date
          );

        const daySessions =
          sessions.filter(
            (session) =>
              session.date ===
              dateString
          );

        const dayTasks =
          tasks.filter(
            (task) =>
              task.dueDate ===
              dateString
          );

        const completedDaySessions =
          daySessions.filter(
            (session) =>
              session.completed
          ).length;

        const completedDayTasks =
          dayTasks.filter(
            (task) =>
              task.completed
          ).length;

        const totalItems =
          daySessions.length +
          dayTasks.length;

        const completedItems =
          completedDaySessions +
          completedDayTasks;

        const percentage =
          totalItems === 0
            ? 0
            : Math.round(
                (
                  completedItems /
                  totalItems
                ) * 100
              );

        days.push({
          date: dateString,

          day: date.toLocaleDateString(
            "en-US",
            {
              weekday: "short",
            }
          ),

          completedSessions:
            completedDaySessions,

          totalSessions:
            daySessions.length,

          completedTasks:
            completedDayTasks,

          totalTasks:
            dayTasks.length,

          completedItems,

          totalItems,

          percentage,
        });
      }

      return days;
    }, [
      sessions,
      tasks,
    ]);

  // =====================================================
  // OVERALL PROGRESS
  // =====================================================

  const overallProgress =
    useMemo(() => {
      const totalItems =
        overallProgressData.reduce(
          (total, day) =>
            total +
            day.totalItems,
          0
        );

      const completedItems =
        overallProgressData.reduce(
          (total, day) =>
            total +
            day.completedItems,
          0
        );

      return totalItems === 0
        ? 0
        : Math.round(
            (
              completedItems /
              totalItems
            ) * 100
          );
    }, [
      overallProgressData,
    ]);

  const totalPlannedSessions =
    overallProgressData.reduce(
      (total, day) =>
        total +
        day.totalSessions,
      0
    );

  const totalCompletedSessions =
    overallProgressData.reduce(
      (total, day) =>
        total +
        day.completedSessions,
      0
    );

  const totalPlannedTasks =
    overallProgressData.reduce(
      (total, day) =>
        total +
        day.totalTasks,
      0
    );

  const totalCompletedTasks =
    overallProgressData.reduce(
      (total, day) =>
        total +
        day.completedTasks,
      0
    );

  // =====================================================
  // UPCOMING TASKS
  // =====================================================

  const upcomingTasks =
    useMemo(() => {
      const today =
        getTodayString();

      return tasks
        .filter(
          (task) =>
            !task.completed &&
            task.dueDate >=
              today
        )
        .sort(
          (a, b) =>
            a.dueDate.localeCompare(
              b.dueDate
            )
        )
        .slice(0, 5);
    }, [tasks]);

  // =====================================================
  // AI STUDY PLAN GENERATOR
  // =====================================================

  const generateAIStudyPlan =
    () => {
      if (!aiSubject.trim()) {
        return;
      }

      const days =
        Number(aiDays);

      const hours =
        Number(aiHours);

      if (
        !Number.isFinite(days) ||
        !Number.isFinite(hours) ||
        days < 1 ||
        days > 30 ||
        hours < 1 ||
        hours > 12
      ) {
        return;
      }

      setAILoading(true);

      const generatedPlan =
        [];

      for (
        let i = 0;
        i < days;
        i++
      ) {
        const date =
          parseDate(
            getTodayString()
          );

        date.setDate(
          date.getDate() +
            i
        );

        const dateString =
          getLocalDateString(
            date
          );

        let topic = "";

        if (i === 0) {
          topic =
            `Introduction to ${aiSubject}`;
        } else if (i === 1) {
          topic =
            `${aiSubject} - Basic Concepts`;
        } else if (i === 2) {
          topic =
            `${aiSubject} - Important Topics`;
        } else if (i === 3) {
          topic =
            `${aiSubject} - Practice Problems`;
        } else if (i === 4) {
          topic =
            `${aiSubject} - Advanced Concepts`;
        } else if (i === 5) {
          topic =
            `${aiSubject} - Revision`;
        } else if (i === 6) {
          topic =
            `${aiSubject} - Mock Test & Final Revision`;
        } else {
          topic =
            `${aiSubject} - Practice & Revision Day ${
              i + 1
            }`;
        }

        generatedPlan.push({
          id:
            Date.now() + i,

          date:
            dateString,

          topic,

          hours,

          completed:
            false,
        });
      }

      setTimeout(() => {
        setAIPlan(
          generatedPlan
        );

        setAILoading(false);
      }, 800);
    };

  // =====================================================
  // ADD AI PLAN AS TASK
  // =====================================================

  const addAIPlanAsTask = (
    plan
  ) => {
    const taskAlreadyExists =
      tasks.some(
        (task) =>
          task.text ===
            plan.topic &&
          task.dueDate ===
            plan.date
      );

    if (taskAlreadyExists) {
      return;
    }

    const newAITask = {
      id: Date.now(),

      text: plan.topic,

      dueDate: plan.date,

      completed: false,
    };

    setTasks(
      (previous) => [
        ...previous,
        newAITask,
      ]
    );
  };

  // =====================================================
  // ADD SESSION
  // =====================================================

  const addSession = () => {
    if (
      !sessionSubject.trim() ||
      !sessionStart ||
      !sessionEnd
    ) {
      return;
    }

    const startMinutes =
      getTimeInMinutes(
        sessionStart
      );

    const endMinutes =
      getTimeInMinutes(
        sessionEnd
      );

    if (
      endMinutes <=
      startMinutes
    ) {
      return;
    }

    const newSession = {
      id: Date.now(),

      subject:
        sessionSubject.trim(),

      start:
        sessionStart,

      end:
        sessionEnd,

      date:
        selectedDate,

      completed:
        false,
    };

    setSessions(
      (previous) => [
        ...previous,
        newSession,
      ]
    );

    setSessionSubject("");

    setSessionStart("");

    setSessionEnd("");

    setShowSessionForm(false);
  };

  // =====================================================
  // DELETE SESSION
  // =====================================================

  const deleteSession = (
    id
  ) => {
    setSessions(
      (previous) =>
        previous.filter(
          (session) =>
            session.id !== id
        )
    );
  };

  // =====================================================
  // TOGGLE SESSION
  // =====================================================

  const toggleSession = (
    id
  ) => {
    setSessions(
      (previous) =>
        previous.map(
          (session) =>
            session.id === id
              ? {
                  ...session,
                  completed:
                    !session.completed,
                }
              : session
        )
    );
  };

  // =====================================================
  // ADD TASK
  // =====================================================

  const addTask = () => {
    if (!newTask.trim()) {
      return;
    }

    const task = {
      id: Date.now(),

      text:
        newTask.trim(),

      dueDate:
        taskDueDate,

      completed:
        false,
    };

    setTasks(
      (previous) => [
        ...previous,
        task,
      ]
    );

    setNewTask("");
  };

  // =====================================================
  // TOGGLE TASK
  // =====================================================

  const toggleTask = (
    id
  ) => {
    setTasks(
      (previous) =>
        previous.map(
          (task) =>
            task.id === id
              ? {
                  ...task,
                  completed:
                    !task.completed,
                }
              : task
        )
    );
  };

  // =====================================================
  // DELETE TASK
  // =====================================================

  const deleteTask = (
    id
  ) => {
    setTasks(
      (previous) =>
        previous.filter(
          (task) =>
            task.id !== id
        )
    );
  };

  // =====================================================
  // CLEAR COMPLETED TASKS
  // =====================================================

  const clearCompletedTasks =
    () => {
      setTasks(
        (previous) =>
          previous.filter(
            (task) =>
              !task.completed
          )
      );
    };

  // =====================================================
  // DATE NAVIGATION
  // =====================================================

  const changeSelectedDate = (
    amount
  ) => {
    const date =
      parseDate(
        selectedDate
      );

    date.setDate(
      date.getDate() +
        amount
    );

    setSelectedDate(
      getLocalDateString(
        date
      )
    );
  };

  const goToToday = () => {
    setSelectedDate(
      getTodayString()
    );
  };

  // =====================================================
  // AUTH LOADING
  // =====================================================

  if (authLoading) {
    return (
      <div className="dashboard-container">
        <div className="welcome-card">
          <h1>
            Loading Dashboard...
          </h1>

          <p>
            Please wait while we
            verify your account.
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // DATA LOADING
  // =====================================================

  if (!dataLoaded) {
    return (
      <div className="dashboard-container">
        <div className="welcome-card">
          <h1>
            Loading Your Data...
          </h1>

          <p>
            Preparing your personal
            study dashboard.
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // DASHBOARD
  // =====================================================

  return (
    <div className="dashboard-container">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="dashboard-header">

        <div className="brand">

          <div className="brand-icon">
            <FaBrain />
          </div>

          <div className="brand-text">

            <span className="brand-title">
              AI Study Planner
            </span>

            <span className="brand-subtitle">
              PRO
            </span>

          </div>

        </div>

        <nav className="dashboard-nav">

          <a href="#dashboard">
            Dashboard
          </a>

          <a href="#tasks">
            Tasks
          </a>

          <a href="#sessions">
            Sessions
          </a>

          <a href="#focus">
            Focus
          </a>

        </nav>

        <div className="profile-area">

          <div className="profile-avatar">
            {currentUser?.username
              ? currentUser.username
                  .charAt(0)
                  .toUpperCase()
              : "U"}
          </div>

          <div className="profile-info">

            <strong>
              {currentUser?.username ||
                "Student"}
            </strong>

            <span>
              {currentUser?.email ||
                "AI Study Planner"}
            </span>

          </div>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </header>

      {/* =================================================
          WELCOME
      ================================================= */}

      <div
        className="welcome-card"
        id="dashboard"
      >

        <h1>
          Welcome back,{" "}
          {currentUser?.first_name ||
            currentUser?.username ||
            "Student"}{" "}
          👋
        </h1>

        <p>
          Plan smarter, study better,
          and track your progress.
        </p>

      </div>

      {/* =================================================
          STATISTICS
      ================================================= */}

      <div className="stats-container">

        <div className="stat-card">

          <FaBookOpen className="stat-icon" />

          <h2>
            Today's Sessions
          </h2>

          <p>
            {totalSessions}
          </p>

          <small>
            {completedSessions} completed
          </small>

        </div>

        <div className="stat-card">

          <FaTasks className="stat-icon" />

          <h2>
            Total Tasks
          </h2>

          <p>
            {tasks.length}
          </p>

          <small>
            {completedTasks} completed
          </small>

        </div>

        <div className="stat-card">

          <FaClock className="stat-icon" />

          <h2>
            Today's Progress
          </h2>

          <p>
            {progress}%
          </p>

          <small>
            Study completion
          </small>

        </div>

      </div>

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <div className="study-plan">

        {/* =================================================
            AI STUDY PLANNER
        ================================================= */}

        <section className="ai-planner-section">

          <div className="ai-planner-header">

            <div>

              <h2>
                🧠 AI Plan Your Study
              </h2>

              <p>
                Create a personalized study
                plan based on your subject,
                available time, and study
                duration.
              </p>

            </div>

            <button
              className="ai-planner-toggle-btn"
              onClick={() =>
                setShowAIPlanner(
                  (previous) =>
                    !previous
                )
              }
            >
              {showAIPlanner
                ? "Close Planner"
                : "Create AI Plan"}
            </button>

          </div>

          {showAIPlanner && (
            <div className="ai-planner-content">

              <div className="ai-planner-input-grid">

                <div className="ai-input-group">

                  <label>
                    Subject
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. DCCN, OS, Python..."
                    value={aiSubject}
                    onChange={(event) =>
                      setAISubject(
                        event.target.value
                      )
                    }
                  />

                </div>

                <div className="ai-input-group">

                  <label>
                    Study Hours Per Day
                  </label>

                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={aiHours}
                    onChange={(event) =>
                      setAIHours(
                        event.target.value
                      )
                    }
                  />

                </div>

                <div className="ai-input-group">

                  <label>
                    Number of Days
                  </label>

                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={aiDays}
                    onChange={(event) =>
                      setAIDays(
                        event.target.value
                      )
                    }
                  />

                </div>

              </div>

              <button
                className="generate-ai-plan-btn"
                onClick={
                  generateAIStudyPlan
                }
                disabled={
                  aiLoading ||
                  !aiSubject.trim()
                }
              >
                {aiLoading
                  ? "🤖 Creating Your Plan..."
                  : "✨ Generate Study Plan"}
              </button>

              {aiPlan.length > 0 && (
                <div className="ai-plan-result">

                  <div className="ai-plan-result-header">

                    <div>

                      <h3>
                        📚 Your Personalized Study Plan
                      </h3>

                      <p>
                        {aiSubject} •{" "}
                        {aiHours} hours/day •{" "}
                        {aiDays} days
                      </p>

                    </div>

                  </div>

                  <div className="ai-plan-list">

                    {aiPlan.map(
                      (plan, index) => (
                        <div
                          className="ai-plan-card"
                          key={plan.id}
                        >

                          <div className="ai-plan-day">

                            <span>
                              Day{" "}
                              {index + 1}
                            </span>

                            <small>
                              {formatShortDate(
                                plan.date
                              )}
                            </small>

                          </div>

                          <div className="ai-plan-topic">

                            <strong>
                              {plan.topic}
                            </strong>

                            <span>
                              ⏱{" "}
                              {plan.hours} hour
                              {plan.hours !== 1
                                ? "s"
                                : ""}
                            </span>

                          </div>

                          <button
                            className="ai-plan-add-btn"
                            onClick={() =>
                              addAIPlanAsTask(
                                plan
                              )
                            }
                          >
                            + Add Task
                          </button>

                        </div>
                      )
                    )}

                  </div>

                </div>
              )}

            </div>
          )}

        </section>

        {/* =================================================
            UPCOMING TASKS
        ================================================= */}

        <section className="upcoming-section">

          <div className="upcoming-header">

            <h2>
              <FaBell />
              Upcoming Tasks
            </h2>

            <p>
              Stay ahead of your deadlines.
            </p>

          </div>

          <div className="upcoming-list">

            {upcomingTasks.length === 0 ? (

              <div className="upcoming-empty">

                <strong>
                  No upcoming tasks
                </strong>

                <span>
                  You're all caught up!
                </span>

              </div>

            ) : (

              upcomingTasks.map(
                (task) => (
                  <div
                    className="upcoming-card"
                    key={task.id}
                  >

                    <div className="upcoming-icon">
                      📝
                    </div>

                    <div className="upcoming-content">

                      <div className="upcoming-title-row">

                        <h3>
                          {task.text}
                        </h3>

                        <span className="upcoming-badge">
                          {getRelativeDateLabel(
                            task.dueDate
                          )}
                        </span>

                      </div>

                      <p>
                        Due:{" "}
                        {formatFullDate(
                          task.dueDate
                        )}
                      </p>

                      <small>
                        {getDaysDifference(
                          task.dueDate
                        ) === 0
                          ? "Due today"
                          : getDaysDifference(
                              task.dueDate
                            ) > 0
                          ? `${getDaysDifference(
                              task.dueDate
                            )} days remaining`
                          : "Overdue"}
                      </small>

                    </div>

                  </div>
                )
              )

            )}

          </div>

        </section>

        {/* =================================================
            TASK MANAGER
        ================================================= */}

        <section
          className="task-manager"
          id="tasks"
        >

          <div className="task-header">

            <div>

              <h2>
                Task Manager
              </h2>

              <p>
                Manage your daily study tasks.
              </p>

            </div>

            <button
              className="clear-completed-btn"
              onClick={
                clearCompletedTasks
              }
            >
              Clear Completed
            </button>

          </div>

          <div className="task-input-area">

            <input
              className="task-input"
              type="text"
              placeholder="Enter a new task..."
              value={newTask}
              onChange={(event) =>
                setNewTask(
                  event.target.value
                )
              }
              onKeyDown={(event) => {
                if (
                  event.key ===
                  "Enter"
                ) {
                  addTask();
                }
              }}
            />

            <button
              className="add-task-btn"
              onClick={addTask}
            >
              Add Task
            </button>

          </div>

          <div className="task-date-area">

            <label>
              <FaCalendarAlt />
              Due Date:
            </label>

            <input
              type="date"
              value={taskDueDate}
              onChange={(event) =>
                setTaskDueDate(
                  event.target.value
                )
              }
            />

          </div>

          <div className="task-list">

            {tasks.length === 0 ? (

              <div className="no-tasks">
                No tasks yet.
              </div>

            ) : (

              tasks.map((task) => {

                const overdue =
                  !task.completed &&
                  task.dueDate <
                    getTodayString();

                return (
                  <div
                    className={`task-item ${
                      task.completed
                        ? "task-completed"
                        : ""
                    } ${
                      overdue
                        ? "task-overdue-item"
                        : ""
                    }`}
                    key={task.id}
                  >

                    <div className="task-content">

                      <input
                        type="checkbox"
                        checked={
                          task.completed
                        }
                        onChange={() =>
                          toggleTask(
                            task.id
                          )
                        }
                      />

                      <div className="task-text-area">

                        <span>
                          {task.text}
                        </span>

                        <small>
                          Due:{" "}
                          {formatShortDate(
                            task.dueDate
                          )}

                          {overdue &&
                            " • Overdue"}
                        </small>

                      </div>

                    </div>

                    <button
                      className="delete-task-btn"
                      onClick={() =>
                        deleteTask(
                          task.id
                        )
                      }
                    >
                      <FaTrash />
                    </button>

                  </div>
                );
              })

            )}

          </div>

        </section>

        {/* =================================================
            DATE NAVIGATION
        ================================================= */}

        <div className="study-date-navigation">

          <button
            className="date-nav-btn"
            onClick={() =>
              changeSelectedDate(-1)
            }
          >
            <FaChevronLeft />
          </button>

          <button
            className="today-date-btn"
            onClick={
              goToToday
            }
          >
            Today
          </button>

          <div className="custom-date-picker">

            <FaCalendarAlt />

            <input
              type="date"
              value={selectedDate}
              onChange={(event) =>
                setSelectedDate(
                  event.target.value
                )
              }
            />

          </div>

          <button
            className="date-nav-btn"
            onClick={() =>
              changeSelectedDate(1)
            }
          >
            <FaChevronRight />
          </button>

        </div>

        {/* =================================================
            SELECTED DATE
        ================================================= */}

        <div className="selected-date-display">

          <h3>
            {formatFullDate(
              selectedDate
            )}
          </h3>

          <p>
            Manage your study sessions
            for this day.
          </p>

        </div>

        {/* =================================================
            SESSION HEADER
        ================================================= */}

        <div
          className="section-header"
          id="sessions"
        >

          <div>

            <h2>
              Study Sessions
            </h2>

            <p>
              Organize your study time.
            </p>

          </div>

          <button
            className="add-session-btn"
            onClick={() =>
              setShowSessionForm(
                (previous) =>
                  !previous
              )
            }
          >
            {showSessionForm
              ? "Close"
              : "Add Session"}
          </button>

        </div>

        {/* =================================================
            SESSION FORM
        ================================================= */}

        {showSessionForm && (
          <div className="session-form">

            <input
              type="text"
              placeholder="Subject / session title"
              value={sessionSubject}
              onChange={(event) =>
                setSessionSubject(
                  event.target.value
                )
              }
            />

            <div className="time-inputs">

              <div>

                <label>
                  Start Time
                </label>

                <input
                  type="time"
                  value={sessionStart}
                  onChange={(event) =>
                    setSessionStart(
                      event.target.value
                    )
                  }
                />

              </div>

              <div>

                <label>
                  End Time
                </label>

                <input
                  type="time"
                  value={sessionEnd}
                  onChange={(event) =>
                    setSessionEnd(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>

            {sessionStart &&
              sessionEnd &&
              getTimeInMinutes(
                sessionEnd
              ) <=
                getTimeInMinutes(
                  sessionStart
                ) && (
                <p className="form-error">
                  End time must be later
                  than start time.
                </p>
              )}

            <button
              className="save-session-btn"
              onClick={
                addSession
              }
            >
              Save Session
            </button>

          </div>
        )}

        {/* =================================================
            SESSION LIST
        ================================================= */}

        <div className="session-list">

          {selectedDateSessions.length === 0 ? (

            <div className="no-sessions">

              <div className="empty-calendar-icon">
                📅
              </div>

              <h3>
                No study sessions
              </h3>

              <p>
                Add a session to start
                planning your day.
              </p>

            </div>

          ) : (

            selectedDateSessions.map(
              (session) => (
                <div
                  className={`study-session ${
                    session.completed
                      ? "completed"
                      : ""
                  }`}
                  key={session.id}
                >

                  <div className="session-info">

                    <h3>
                      {session.subject}
                    </h3>

                    <p>
                      {formatTime(
                        session.start
                      )}
                      {" – "}
                      {formatTime(
                        session.end
                      )}
                    </p>

                  </div>

                  <div className="session-actions">

                    <label className="session-check">

                      <input
                        type="checkbox"
                        checked={
                          session.completed
                        }
                        onChange={() =>
                          toggleSession(
                            session.id
                          )
                        }
                      />

                      <span>
                        {session.completed
                          ? "Completed"
                          : "Complete"}
                      </span>

                    </label>

                    <button
                      className="delete-session-btn"
                      onClick={() =>
                        deleteSession(
                          session.id
                        )
                      }
                    >
                      <FaTrash />
                    </button>

                  </div>

                </div>
              )
            )

          )}

        </div>

        {/* =================================================
            DAILY PROGRESS
        ================================================= */}

        <div className="progress-section">

          <div className="progress-header">

            <h2>
              📊{" "}
              {getRelativeDateLabel(
                selectedDate
              )}{" "}
              Progress
            </h2>

            <span>
              {progress}%
            </span>

          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

          <p>
            {completedSessions} of{" "}
            {totalSessions}{" "}
            {totalSessions === 1
              ? "study session"
              : "study sessions"}{" "}
            completed
          </p>

        </div>

        {/* =================================================
            OVERALL IMPROVEMENT
        ================================================= */}

        <div className="overall-improvement">

          <div className="improvement-header">

            <div>

              <h2>
                📈 Overall Study Progress
              </h2>

              <p>
                Your real activity from
                the last 7 days.
              </p>

            </div>

            <div className="overall-score">

              <span>
                {overallProgress}%
              </span>

              <small>
                completion
              </small>

            </div>

          </div>

          <div className="improvement-content">

            {/* STUDY SESSIONS */}

            <div className="improvement-item">

              <div className="improvement-label">

                <div>

                  <div className="improvement-icon">
                    📚
                  </div>

                  <strong>
                    Study Sessions
                  </strong>

                </div>

                <span>
                  {totalCompletedSessions}/
                  {totalPlannedSessions}
                </span>

              </div>

              <div className="improvement-bar">

                <div
                  className="improvement-fill sessions-fill"
                  style={{
                    width: `${
                      totalPlannedSessions === 0
                        ? 0
                        : Math.round(
                            (
                              totalCompletedSessions /
                              totalPlannedSessions
                            ) * 100
                          )
                    }%`,
                  }}
                />

              </div>

              <small>
                Completed sessions in the
                last 7 days
              </small>

            </div>

            {/* TASKS */}

            <div className="improvement-item">

              <div className="improvement-label">

                <div>

                  <div className="improvement-icon">
                    📝
                  </div>

                  <strong>
                    Tasks
                  </strong>

                </div>

                <span>
                  {totalCompletedTasks}/
                  {totalPlannedTasks}
                </span>

              </div>

              <div className="improvement-bar">

                <div
                  className="improvement-fill tasks-fill"
                  style={{
                    width: `${
                      totalPlannedTasks === 0
                        ? 0
                        : Math.round(
                            (
                              totalCompletedTasks /
                              totalPlannedTasks
                            ) * 100
                          )
                    }%`,
                  }}
                />

              </div>

              <small>
                Completed tasks in the
                last 7 days
              </small>

            </div>

            {/* OVERALL ACTIVITY */}

            <div className="improvement-item">

              <div className="improvement-label">

                <div>

                  <div className="improvement-icon">
                    🎯
                  </div>

                  <strong>
                    Overall Activity
                  </strong>

                </div>

                <span>
                  {overallProgress}%
                </span>

              </div>

              <div className="improvement-bar">

                <div
                  className="improvement-fill today-fill"
                  style={{
                    width: `${overallProgress}%`,
                  }}
                />

              </div>

              <small>
                Sessions and tasks completed
                vs planned
              </small>

            </div>

          </div>

          <div className="improvement-footer">

            {overallProgress === 0
              ? "No completed activity has been recorded in the last 7 days yet. Start a session or complete a task to build your progress."
              : `You've completed ${totalCompletedSessions} of ${totalPlannedSessions} planned sessions and ${totalCompletedTasks} of ${totalPlannedTasks} planned tasks in the last 7 days.`}

          </div>

        </div>

        {/* =================================================
            OVERALL PROGRESS GRAPH
        ================================================= */}

        <div className="overall-progress-section">

          <div className="overall-progress-header">

            <div>

              <h2>
                📊 7-Day Progress Graph
              </h2>

              <p>
                Daily completion based on
                your actual study sessions
                and tasks.
              </p>

            </div>

            <div className="overall-progress-percentage">
              {overallProgress}%
            </div>

          </div>

          <div className="progress-graph">

            <div className="progress-graph-header">

              <h3>
                Daily completion
              </h3>

              <span>
                Completed planned activity
                for each day.
              </span>

            </div>

            <div className="graph-container">

              {overallProgressData.map(
                (day) => (
                  <div
                    className="graph-column"
                    key={day.date}
                    title={`${day.day}: ${day.percentage}% completed`}
                  >

                    <div className="graph-value">
                      {day.percentage}%
                    </div>

                    <div className="graph-bar-wrapper">

                      <div
                        className="graph-bar"
                        style={{
                          height: `${
                            day.percentage ===
                            0
                              ? day.totalItems >
                                0
                                ? 5
                                : 0
                              : day.percentage
                          }%`,
                        }}
                      />

                    </div>

                    <div className="graph-day">
                      {day.day}
                    </div>

                  </div>
                )
              )}

            </div>

          </div>

        </div>

        {/* =================================================
            FOCUS TIMER
        ================================================= */}

        <div
          className="pomodoro-section"
          id="focus"
        >

          <h2>
            🍅 Focus Timer
          </h2>

          <p className="timer-description">
            Choose how long you want
            to focus.
          </p>

          <div className="focus-duration-control">

            <label>
              Focus Duration
            </label>

            <div className="duration-input-row">

              <input
                type="number"
                min="1"
                max="180"
                value={focusMinutes}
                disabled={isRunning}
                onChange={(event) =>
                  setFocusDuration(
                    event.target.value
                  )
                }
              />

              <span>
                minutes
              </span>

            </div>

          </div>

          <div className="timer-presets">

            {[10, 25, 30, 45, 60].map(
              (preset) => (
                <button
                  key={preset}
                  onClick={() =>
                    setFocusDuration(
                      preset
                    )
                  }
                  disabled={
                    isRunning
                  }
                >
                  {preset} min
                </button>
              )
            )}

          </div>

          <div className="timer-display">

            {String(
              timerMinutes
            ).padStart(2, "0")}

            :

            {String(
              timerSeconds
            ).padStart(2, "0")}

          </div>

          <p className="timer-status">

            {timeLeft === 0
              ? "🎉 Focus Session Complete! Great work!"
              : isRunning
              ? "🔥 Focus Mode Active"
              : "Ready to Focus"}

          </p>

          <div className="timer-buttons">

            <button
              className="start-btn"
              disabled={
                timeLeft === 0
              }
              onClick={() =>
                setIsRunning(
                  (previous) =>
                    !previous
                )
              }
            >

              {isRunning
                ? "⏸ Pause"
                : "▶ Start"}

            </button>

            <button
              className="reset-btn"
              onClick={
                resetTimer
              }
            >
              ↻ Reset
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;