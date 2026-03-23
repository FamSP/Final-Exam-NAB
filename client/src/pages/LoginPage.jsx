import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData);
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M12.186 1.83227C12.3853 1.45892 12.9231 1.464 13.1147 1.8412L22.9556 21.214C23.1678 21.6318 22.8631 22.1287 22.3957 22.1287H12.9157C12.4283 22.1287 12.0305 21.7411 11.9863 21.258L12.186 1.83227Z" fill="#0052CC"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M11.0829 2.11584C10.8845 1.73356 10.3444 1.73977 10.1542 2.1264L1.04419 20.6402C0.835845 21.0637 1.14407 21.5645 1.61633 21.5645H10.1423C10.6136 21.5645 11.0028 21.1963 11.0543 20.728L11.0829 2.11584Z" fill="#2684FF"/>
          </svg>
          <span style={{letterSpacing: '1px', fontSize: '20px', fontWeight: 900}}>SE NPRU TaskFlow Mini</span>
        </div>
        
        <h1 className="auth-title">Log in to continue</h1>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">
              Email <span className="form-label-required">*</span>
            </label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Password <span className="form-label-required">*</span>
            </label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          <button type="submit" disabled={isLoggingIn} className="primary-button hover-effect">
            {isLoggingIn ? <Loader2 className="spinner" size={18} /> : "Continue"}
          </button>
        </form>

        <div className="auth-footer">
          Or login with:
          <div className="auth-alt-links">
             <Link to="/signup" className="auth-link">Sign up for an account</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
