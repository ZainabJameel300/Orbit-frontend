import axios from "axios";

const api = axios.create({
  baseURL:import.meta.env.VITE_BACK_END_SERVER_URL ,
});

// Attach the saved JWT so protected API calls can identify the signed-in user.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;