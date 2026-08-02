import axios from "axios";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

const API = axios.create({
  baseURL: API_BASE_URL,
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API request failed:", error.message);
    return Promise.reject(error);
  }
);

export default API;