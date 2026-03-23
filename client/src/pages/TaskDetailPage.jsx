import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTaskStore } from "../store/useTaskStore";
import { useAuthStore } from "../store/useAuthStore";
import { ArrowLeft, Trash2, Loader2, Edit } from "lucide-react";

const TaskDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { taskDetail, isFetchingTaskDetail, fetchTaskById, deleteTask, updateTask } = useTaskStore();
  const { authUser } = useAuthStore();

  useEffect(() => {
    fetchTaskById(id);
  }, [id, fetchTaskById]);

  const handleDelete = async () => {
    await deleteTask(id);
    navigate("/");
  };

  const toggleStatus = async () => {
    if (taskDetail) {
      await updateTask(id, { status: taskDetail.status === "completed" ? "pending" : "completed" });
      fetchTaskById(id);
    }
  };

  if (isFetchingTaskDetail || !taskDetail) {
    return (
      <div className="dashboard-layout">
        <nav className="topnav">
          <div className="topnav-brand">SE NPRU TaskFlow Mini</div>
        </nav>
        <main className="main-content" style={{display: 'flex', justifyContent: 'center', paddingTop: '80px'}}>
          <Loader2 className="spinner" size={32} color="var(--blue-600)" />
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <nav className="topnav">
        <div className="topnav-brand" style={{ fontSize: '14px', fontWeight: 500 }}>
          <Link to="/" style={{color: 'var(--navy-800)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px'}}>
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
        </div>
        <div className="topnav-actions">
          <span className="user-greeting">
            Hello, {authUser?.fullName}
          </span>
        </div>
      </nav>

      <main className="main-content" style={{maxWidth: '800px', marginTop: '24px'}}>
        <div style={{backgroundColor: 'var(--neutral-0)', borderRadius: '3px', padding: '32px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--neutral-40)'}}>
          
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px'}}>
            <h1 style={{fontSize: '24px', fontWeight: 500, color: taskDetail.status === "completed" ? 'var(--neutral-60)' : 'var(--navy-800)', textDecoration: taskDetail.status === "completed" ? 'line-through' : 'none'}}>
              {taskDetail.title}
            </h1>
            <div style={{display: 'flex', gap: '8px'}}>
              <Link to={`/edit-task/${taskDetail._id}`} className="action-btn" style={{backgroundColor: 'var(--neutral-10)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '3px', textDecoration: 'none'}}>
                <Edit size={16} color="var(--blue-600)" />
              </Link>
              <button onClick={handleDelete} className="delete-btn" style={{opacity: 1, backgroundColor: 'var(--neutral-20)', width: '32px', height: '32px'}}>
                <Trash2 size={16} color="var(--red-400)" />
              </button>
            </div>
          </div>

          <div style={{display: 'flex', gap: '12px', marginBottom: '32px'}}>
            <span className={`priority-badge priority-${taskDetail.priority}`}>
              {taskDetail.priority} Priority
            </span>
            <span className="priority-badge" style={{backgroundColor: taskDetail.status === 'completed' ? 'var(--green-100)' : 'var(--blue-100)', color: taskDetail.status === 'completed' ? 'var(--green-400)' : 'var(--blue-600)'}}>
              Status: {taskDetail.status}
            </span>
          </div>

          <div style={{marginBottom: '40px', color: 'var(--navy-900)', fontSize: '14px', lineHeight: '1.6'}}>
            <h3 style={{fontSize: '14px', color: 'var(--neutral-70)', marginBottom: '8px', fontWeight: 600}}>Description</h3>
            <p>{taskDetail.description || "No description provided."}</p>
          </div>

          <div style={{borderTop: '1px solid var(--neutral-40)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{fontSize: '12px', color: 'var(--neutral-60)'}}>
              Created precisely on: {new Date(taskDetail.createdAt).toLocaleString()}
            </div>
            <button onClick={toggleStatus} className="primary-button" style={{width: 'auto', marginTop: 0}}>
              Mark as {taskDetail.status === "completed" ? "Pending" : "Completed"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TaskDetailPage;
