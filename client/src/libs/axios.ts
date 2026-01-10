import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL!,
  timeout: 1000,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // redirect ke halaman login
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// export
export default api;
