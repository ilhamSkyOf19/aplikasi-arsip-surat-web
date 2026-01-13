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
    // 🔴 TIMEOUT
    if (error.code === "ECONNABORTED") {
      // console.error("Request timeout");
      // alert("Koneksi terlalu lama, silakan coba lagi");
      return (window.location.href = "/login");
    }

    // autorized
    if (error.response?.status === 401) {
      // redirect ke halaman login
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// export
export default api;
