import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useTaskStore = create((set) => ({
  tasks: [],
  isLoading: false,

  // ดึงรายการงานทั้งหมด (GET /task)
  fetchTasks: async () => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.get("/tasks");
      set({ tasks: res.data });
    } catch (error) {
      toast.error(error.response.data.message || "ไม่สามารถดึงข้อมูลงานได้");
    } finally {
      set({ isLoading: false });
    }
  },

  // สร้างงานใหม่ (POST /task)
  createTask: async (taskData) => {
    try {
      const res = await axiosInstance.post("/tasks", taskData);
      set((state) => ({ tasks: [res.data, ...state.tasks] }));
      toast.success("สร้างงานสำเร็จ");
    } catch (error) {
      toast.error(error.response?.data?.message || "สร้างงานไม่สำเร็จ");
    }
  },

  // อัปเดตงาน (PUT /task/:id)
  updateTask: async (id, updateData) => {
    try {
      const res = await axiosInstance.put(`/tasks/${id}`, updateData);
      set((state) => ({
        tasks: state.tasks.map((t) => (t._id === id ? res.data : t)),
      }));
      toast.success("อัปเดตงานเรียบร้อย");
    } catch (error) {
      toast.error(error.response.data.message || "อัปเดตงานไม่สำเร็จ");
    }
  },

  // ลบงาน (DELETE /task/:id)
  deleteTask: async (id) => {
    try {
      await axiosInstance.delete(`/tasks/${id}`);
      set((state) => ({
        tasks: state.tasks.filter((t) => t._id !== id),
      }));
      toast.success("ลบงานแล้ว");
    } catch (error) {
      toast.error(error.response.data.message || "ลบงานไม่สำเร็จ");
    }
  },
}));
