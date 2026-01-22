import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5075/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔐 Attach JWT token to every request (except login)
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token && !config.url.includes("/auth/login")) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosClient;
