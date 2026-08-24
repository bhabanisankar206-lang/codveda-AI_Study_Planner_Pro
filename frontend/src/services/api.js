import axios from "axios";

// =====================================================
// API BASE URL
// =====================================================

const API_BASE_URL = "http://127.0.0.1:8000/api";

// =====================================================
// AXIOS INSTANCE
// =====================================================

const api = axios.create({
  baseURL: API_BASE_URL,

  headers: {
    "Content-Type": "application/json",
  },
});

// =====================================================
// ADD AUTH TOKEN AUTOMATICALLY
// =====================================================

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");

    if (token) {
      config.headers = config.headers || {};

      config.headers.Authorization = `Token ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// =====================================================
// HANDLE UNAUTHORIZED REQUESTS
// =====================================================

api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");
    }

    return Promise.reject(error);
  }
);

// =====================================================
// REGISTER
// =====================================================

export const registerUser = async (
  username,
  email,
  password
) => {
  const response = await api.post(
    "/accounts/register/",
    {
      username,
      email,
      password,
    }
  );

  return response.data;
};

// =====================================================
// LOGIN
// =====================================================

export const loginUser = async (
  email,
  password
) => {
  const response = await api.post(
    "/accounts/login/",
    {
      email,
      password,
    }
  );

  return response.data;
};

// =====================================================
// LOGOUT
// =====================================================

export const logoutUser = async () => {
  const token = localStorage.getItem("authToken");

  try {
    if (token) {
      await api.post("/accounts/logout/");
    }
  } catch (error) {
    console.error(
      "Logout error:",
      error.response?.data || error.message
    );
  } finally {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
  }
};

// =====================================================
// CURRENT USER
// =====================================================

export const getCurrentUser = async () => {
  const response = await api.get(
    "/accounts/me/"
  );

  return response.data;
};

// =====================================================
// TASKS
// =====================================================

export const getTasks = async () => {
  const response = await api.get(
    "/planner/tasks/"
  );

  return response.data;
};

export const createTask = async (taskData) => {
  const response = await api.post(
    "/planner/tasks/",
    taskData
  );

  return response.data;
};

export const updateTask = async (
  taskId,
  taskData
) => {
  const response = await api.patch(
    `/planner/tasks/${taskId}/`,
    taskData
  );

  return response.data;
};

export const deleteTask = async (taskId) => {
  const response = await api.delete(
    `/planner/tasks/${taskId}/`
  );

  return response.data;
};

// =====================================================
// STUDY SESSIONS
// =====================================================

export const getStudySessions = async () => {
  const response = await api.get(
    "/planner/sessions/"
  );

  return response.data;
};

export const createStudySession = async (
  sessionData
) => {
  const response = await api.post(
    "/planner/sessions/",
    sessionData
  );

  return response.data;
};

export const updateStudySession = async (
  sessionId,
  sessionData
) => {
  const response = await api.patch(
    `/planner/sessions/${sessionId}/`,
    sessionData
  );

  return response.data;
};

export const deleteStudySession = async (
  sessionId
) => {
  const response = await api.delete(
    `/planner/sessions/${sessionId}/`
  );

  return response.data;
};

// =====================================================
// FOCUS SESSION
// =====================================================

export const createFocusSession = async (
  focusData
) => {
  const response = await api.post(
    "/planner/focus/",
    focusData
  );

  return response.data;
};

// =====================================================
// DEFAULT EXPORT
// =====================================================

export default api;