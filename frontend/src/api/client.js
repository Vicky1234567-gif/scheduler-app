import axios from "axios";

// 开发环境用 Vite 代理，生产环境用完整后端地址
const baseURL = import.meta.env.PROD
  ? import.meta.env.VITE_API_URL
  : "/api";

const client = axios.create({
  baseURL: baseURL || "/api",
  headers: { "Content-Type": "application/json" },
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default client;
