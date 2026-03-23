import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useAuthStore = create((set) => ({
  authUser: null,
  isCheckingAuth: true,
  isSigningUp: false,
  isLoggingIn: false,

  // ตรวจสอบว่าผู้ใช้ Login อยู่หรือไม่ตอนเปิดเว็บ
  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/user/check");
      set({ authUser: res.data });
    } catch {
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  login: async (data) => {
    try {
      const res = await axiosInstance.post("/user/login", data);
      set({ authUser: res.data });
      toast.success("เข้าสู่ระบบสำเร็จ");
    } catch (error) {
      toast.error(error.response.data.message || "เกิดข้อผิดพลาด");
    }
  },

  signup: async (data) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/user/signup", data);
      set({ authUser: res.data });
      toast.success("สมัครสมาชิกสำเร็จ");
    } catch (error) {
      toast.error(error.response.data.message || "สมัครสมาชิกไม่สำเร็จ");
    } finally {
      set({ isSigningUp: false });
    }
  },
  // และปรับปรุงฟังก์ชัน login ให้ตั้งค่า isLoggingIn ด้วยหลักการเดียวกัน

  logout: async () => {
    try {
      await axiosInstance.post("/user/logout");
      set({ authUser: null });
      toast.success("ออกจากระบบแล้ว");
    } catch (error) {
      toast.error(error.response.data.message || "Logout ไม่สำเร็จ");
    }
  },
}));
