import { useEffect, useState } from "react";
import { useTaskStore } from "../store/useTaskStore";
import { useAuthStore } from "../store/useAuthStore";
import { Trash2, CheckCircle, Plus } from "lucide-react";

const HomePage = () => {
  const { tasks, fetchTasks, createTask, updateTask, deleteTask, isLoading } =
    useTaskStore();
  const { logout, authUser } = useAuthStore();
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    createTask({ title });
    setTitle("");
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">
          SE TaskFlow: {authUser?.fullName}
        </h1>
        <button onClick={logout} className="text-red-500 underline">
          Logout
        </button>
      </div>

      <form onSubmit={handleCreate} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="เพิ่มงานใหม่..."
          className="flex-1 border p-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded flex items-center"
        >
          <Plus size={20} /> เพิ่ม
        </button>
      </form>

      {isLoading ? (
        <p>กำลังโหลดงาน...</p>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="flex justify-between items-center border p-4 rounded bg-white shadow-sm"
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() =>
                    updateTask(task._id, {
                      status:
                        task.status === "completed" ? "pending" : "completed",
                    })
                  }
                  className={
                    task.status === "completed"
                      ? "text-green-500"
                      : "text-gray-300"
                  }
                >
                  <CheckCircle size={24} />
                </button>
                <span
                  className={
                    task.status === "completed"
                      ? "line-through text-gray-400"
                      : ""
                  }
                >
                  {task.title}
                </span>
              </div>
              <button
                onClick={() => deleteTask(task._id)}
                className="text-red-400 hover:text-red-600"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
