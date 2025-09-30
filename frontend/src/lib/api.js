import axios from "axios";
import Cookies from "js-cookie";

const API_BASE = process.env.REACT_APP_API_BASE || ""; // use CRA proxy in dev

const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use((config) => {
  const token = Cookies.get("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
