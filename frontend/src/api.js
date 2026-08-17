import axios from "axios";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "./constant";

const apiUrl = "/choreo-apis/awbo/backend/rest-api-be2/v1.0";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL : apiUrl,
});

// 1. Attach Access Token to every outgoing request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 2. Helper to get a new access token using the refresh token
export const refreshToken = async () => {
  const refresh = localStorage.getItem(REFRESH_TOKEN);

  if (!refresh) {
    localStorage.clear();
    return false;
  }

  try {
    const baseURL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL : apiUrl;
    const response = await axios.post(`${baseURL}/api/token/refresh/`, {
      refresh: refresh,
    });

    if (response.status === 200 && response.data.access) {
      localStorage.setItem(ACCESS_TOKEN, response.data.access);
      return true;
    }
  } catch (error) {
    console.error("Token refresh failed:", error);
    localStorage.clear();
  }

  return false;
};

// 3. Catch 401 errors automatically, refresh token, and retry request
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Prevent infinite loops on login/refresh endpoints
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/api/token/")
    ) {
      originalRequest._retry = true;

      const success = await refreshToken();
      if (success) {
        originalRequest.headers.Authorization = `Bearer ${localStorage.getItem(ACCESS_TOKEN)}`;
        return api(originalRequest);
      }
    }

    return Promise.reject(error);
  }
);

export default api;