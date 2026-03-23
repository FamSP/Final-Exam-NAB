// store/useTaskStore.js
import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useTaskStore = create((set) => ({
  tasks: [],
  isFetchingTasks: false,
  taskDetail: null,
  isFetchingTaskDetail: false,

  fetchTaskById: async (id) => {
    set({ isFetchingTaskDetail: true, taskDetail: null });
    try {
      const res = await axiosInstance.get(`/tasks/${id}`);
      set({ taskDetail: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "ดึงข้อมูลงานล้มเหลว");
    } finally {
      set({ isFetchingTaskDetail: false });
    }
  },

  fetchTasks: async () => {
    set({ isFetchingTasks: true });
    try {
      const res = await axiosInstance.get("/tasks");
      set({ tasks: res.data });
    } catch (error) {
      toast.error(error.response.data.message || "ดึงข้อมูลล้มเหลว");
    } finally {
      set({ isFetchingTasks: false });
    }
  },

  createTask: async (data) => {
    try {
      const res = await axiosInstance.post("/tasks", data);
      set((state) => ({ tasks: [res.data, ...state.tasks] }));
      toast.success("เพิ่มงานสำเร็จ");
    } catch (error) {
      toast.error(error.response.data.message || "ไม่สามารถเพิ่มงานได้");
    }
  },

  deleteTask: async (id) => {
    try {
      await axiosInstance.delete(`/tasks/${id}`);
      set((state) => ({ tasks: state.tasks.filter((t) => t._id !== id) }));
      toast.success("ลบงานแล้ว");
    } catch (error) {
      toast.error(error.response.data.message || "ลบงานไม่สำเร็จ");
    }
  },

  updateTask: async (id, data) => {
    try {
      const res = await axiosInstance.put(`/tasks/${id}`, data);
      set((state) => ({
        tasks: state.tasks.map((t) => (t._id === id ? res.data : t)),
      }));
    } catch (error) {
      toast.error(error.response.data.message || "อัปเดตไม่สำเร็จ");
    }
  },
}));
