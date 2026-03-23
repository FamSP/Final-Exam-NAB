import { useEffect, useState } from "react";
import { useTaskStore } from "../store/useTaskStore";
import { useAuthStore } from "../store/useAuthStore";
import { Plus, Trash2, LogOut, Loader2, Edit, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "../App.css";

const HomePage = () => {
  const {
    tasks,
    fetchTasks,
    createTask,
    deleteTask,
    updateTask,
    isFetchingTasks,
  } = useTaskStore();
  const { authUser, logout } = useAuthStore();
  const [newTask, setNewTask] = useState({ title: "", priority: "medium" });

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    createTask(newTask);
    setNewTask({ title: "", priority: "medium" });
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === "completed").length;
  const pendingTasks = totalTasks - completedTasks;
  const highPriority = tasks.filter(t => t.priority === "high" && t.status !== "completed").length;

  return (
    <div className="dashboard-layout bg-colorful">
      {/* Top Navigation */}
      <nav className="topnav colorful-nav">
        <div className="topnav-brand" style={{color: 'white'}}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M12.186 1.83227C12.3853 1.45892 12.9231 1.464 13.1147 1.8412L22.9556 21.214C23.1678 21.6318 22.8631 22.1287 22.3957 22.1287H12.9157C12.4283 22.1287 12.0305 21.7411 11.9863 21.258L12.186 1.83227Z" fill="#FFF"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M11.0829 2.11584C10.8845 1.73356 10.3444 1.73977 10.1542 2.1264L1.04419 20.6402C0.835845 21.0637 1.14407 21.5645 1.61633 21.5645H10.1423C10.6136 21.5645 11.0028 21.1963 11.0543 20.728L11.0829 2.11584Z" fill="#E2E8F0"/>
          </svg>
          <span style={{letterSpacing: '0.5px'}}>SE NPRU TaskFlow Mini</span>
        </div>
        <div className="topnav-actions" style={{color: 'white'}}>
          <span className="user-greeting" style={{color: 'white', fontWeight: 500}}>
            Hello, {authUser?.fullName}
          </span>
          <button onClick={logout} className="logout-btn glass-btn">
            <LogOut size={16} /> Log out
          </button>
        </div>
      </nav>

      <main className="main-content">
        <div className="page-header">
          <h1 className="page-title gradient-text">Dashboard</h1>
        </div>

        {/* Dashboard Stats */}
        <div className="dashboard-stats">
          <div className="stat-card gradient-blue">
            <div className="stat-icon"><CheckCircle size={24}/></div>
            <div className="stat-info">
              <h3>Total Tasks</h3>
              <p>{totalTasks}</p>
            </div>
          </div>
          <div className="stat-card gradient-green">
            <div className="stat-icon"><CheckCircle size={24}/></div>
            <div className="stat-info">
              <h3>Completed</h3>
              <p>{completedTasks}</p>
            </div>
          </div>
          <div className="stat-card gradient-orange">
            <div className="stat-icon"><Clock size={24}/></div>
            <div className="stat-info">
              <h3>Pending</h3>
              <p>{pendingTasks}</p>
            </div>
          </div>
          <div className="stat-card gradient-red">
            <div className="stat-icon"><AlertCircle size={24}/></div>
            <div className="stat-info">
              <h3>High Priority</h3>
              <p>{highPriority}</p>
            </div>
          </div>
        </div>

        {/* Create Task Section */}
        <form onSubmit={handleCreateTask} className="create-task-bar glass-panel">
          <input
            type="text"
            placeholder="What needs to be done today?"
            className="create-task-input"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <select
            className="create-task-select"
            value={newTask.priority}
            onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
          >
            <option value="low">Low Priority 🟢</option>
            <option value="medium">Medium Priority 🟡</option>
            <option value="high">High Priority 🔴</option>
          </select>
          <button type="submit" className="create-btn vibrant-btn">
            Add Task <Plus size={16} />
          </button>
        </form>

        {isFetchingTasks ? (
          <div className="loading-container">
            <Loader2 className="spinner" size={32} color="#667EEA" />
          </div>
        ) : tasks.length === 0 ? (
          <div className="task-list glass-panel">
             <div className="empty-state">No tasks available. Let's get things done! 🚀</div>
          </div>
        ) : (
          <div className="task-list glass-panel">
            {tasks.map((task) => (
              <div key={task._id} className="task-item colorful-item">
                <div className="task-item-content">
                  <input
                    type="checkbox"
                    checked={task.status === "completed"}
                    className="task-checkbox"
                    onChange={() =>
                      updateTask(task._id, {
                        status: task.status === "completed" ? "pending" : "completed",
                      })
                    }
                  />
                  <Link to={`/task/${task._id}`} className={`task-title ${task.status === "completed" ? "completed" : ""}`} style={{textDecoration: 'none', fontWeight: task.status === "completed" ? 'normal' : '600'}}>
                    {task.title}
                  </Link>
                  <span className={`priority-badge vibrant-badge-${task.priority}`}>
                    {task.priority}
                  </span>
                </div>
                <div className="task-actions">
                  <Link to={`/edit-task/${task._id}`} className="action-btn edit-btn" title="Edit task" style={{textDecoration: 'none'}}>
                    <Edit size={16} />
                  </Link>
                  <button
                    onClick={() => deleteTask(task._id)}
                    className="action-btn delete-btn"
                    title="Delete task"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
