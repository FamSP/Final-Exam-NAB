import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:5000/api/v1", // URL ของ Backend
  withCredentials: true, // สำคัญมาก: เพื่อให้ส่ง Cookie ไปพร้อมกับ Request
});
