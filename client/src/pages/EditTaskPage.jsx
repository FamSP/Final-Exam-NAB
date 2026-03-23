import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTaskStore } from "../store/useTaskStore";
import { useAuthStore } from "../store/useAuthStore";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import toast from "react-hot-toast";
import "../App.css";

const EditTaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { taskDetail, isFetchingTaskDetail, fetchTaskById, updateTask } = useTaskStore();
  const { authUser } = useAuthStore();
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    status: "pending"
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchTaskById(id);
  }, [id, fetchTaskById]);

  useEffect(() => {
    if (taskDetail) {
      setFormData({
        title: taskDetail.title || "",
        description: taskDetail.description || "",
        priority: taskDetail.priority || "medium",
        status: taskDetail.status || "pending"
      });
    }
  }, [taskDetail]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error("Title is required");
      return;
    }
    setIsSaving(true);
    await updateTask(id, formData);
    setIsSaving(false);
    toast.success("Task updated successfully");
    navigate(`/task/${id}`);
  };

  if (isFetchingTaskDetail || !taskDetail) {
    return (
      <div className="dashboard-layout bg-colorful">
        <nav className="topnav colorful-nav">
          <div className="topnav-brand" style={{color: 'white'}}>SE NPRU TaskFlow Mini</div>
        </nav>
        <main className="main-content" style={{display: 'flex', justifyContent: 'center', paddingTop: '80px'}}>
          <Loader2 className="spinner" size={32} color="#667EEA" />
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-layout bg-colorful">
      <nav className="topnav colorful-nav">
        <div className="topnav-brand" style={{ fontSize: '14px', fontWeight: 500 }}>
          <Link to="/" style={{color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px'}}>
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
        </div>
        <div className="topnav-actions">
          <span className="user-greeting" style={{color: 'white'}}>
            Editing as {authUser?.fullName}
          </span>
        </div>
      </nav>

      <main className="main-content" style={{maxWidth: '600px', marginTop: '32px'}}>
        <div className="glass-panel" style={{padding: '32px'}}>
          <h1 className="gradient-text" style={{fontSize: '24px', marginBottom: '24px'}}>Edit Task</h1>
          
          <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
            <div className="form-group" style={{marginBottom: 0}}>
              <label className="form-label" style={{color: 'var(--navy-800)'}}>Task Title <span className="form-label-required">*</span></label>
              <input
                type="text"
                className="form-input"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
                style={{borderColor: '#DFE1E6', background: 'white'}}
              />
            </div>

            <div className="form-group" style={{marginBottom: 0}}>
              <label className="form-label" style={{color: 'var(--navy-800)'}}>Description</label>
              <textarea
                className="form-input"
                rows="4"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Add more details about this task..."
                style={{borderColor: '#DFE1E6', background: 'white', resize: 'vertical'}}
              />
            </div>

            <div style={{display: 'flex', gap: '20px'}}>
              <div className="form-group" style={{flex: 1, marginBottom: 0}}>
                <label className="form-label" style={{color: 'var(--navy-800)'}}>Priority</label>
                <select
                  className="form-input"
                  value={formData.priority}
                  onChange={(e) => setFormData({...formData, priority: e.target.value})}
                  style={{borderColor: '#DFE1E6', background: 'white'}}
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
              </div>

              <div className="form-group" style={{flex: 1, marginBottom: 0}}>
                <label className="form-label" style={{color: 'var(--navy-800)'}}>Status</label>
                <select
                  className="form-input"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  style={{borderColor: '#DFE1E6', background: 'white'}}
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div style={{marginTop: '16px', display: 'flex', gap: '12px'}}>
              <button type="submit" disabled={isSaving} className="primary-button vibrant-btn" style={{marginTop: 0, flex: 1}}>
                {isSaving ? <Loader2 className="spinner" size={18} /> : <><Save size={18} /> Save Changes</>}
              </button>
              <Link to={`/task/${id}`} className="primary-button" style={{marginTop: 0, flex: 1, background: 'var(--neutral-30)', color: 'var(--navy-800)', textDecoration: 'none'}}>
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default EditTaskPage;
