import axios from "axios";

/**
 * Instance Axios terpusat.
 * - baseURL diambil dari env NEXT_PUBLIC_API_BASE_URL (default http://localhost:3000)
 * - Interceptor request menambahkan Bearer token bila tersedia di localStorage
 * - Interceptor response menormalkan pesan error
 */
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Terjadi kesalahan tak terduga";
    return Promise.reject(new Error(message));
  }
);
