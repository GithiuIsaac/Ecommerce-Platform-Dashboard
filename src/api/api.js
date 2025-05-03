import axios from "axios";

const DEFAULT_BASE_URL = "http://localhost:5000";
const API_URL = "https://ecommerce-backend-7hte.onrender.com";
const API_BASE_URL = API_URL || DEFAULT_BASE_URL;

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  withCredentials: true,
});

export default api;
