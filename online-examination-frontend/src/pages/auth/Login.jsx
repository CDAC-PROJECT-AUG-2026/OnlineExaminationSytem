import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useApp();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const result = login(email.trim(), password);
    if (!result.ok) return setError(result.message);
    navigate(`/${result.user.role.toLowerCase()}`);
  }

  return (
    <div className="auth-page">
      <div className="auth-card card border-0 shadow-sm">
        <Link to="/" className="brand text-decoration-none mb-4">
          <span className="brand-mark">E</span> ExamPortal
        </Link>
        <h1 className="h3 fw-bold">Welcome back</h1>
        <p className="text-secondary mb-4">
          Sign in to continue to your workspace.
        </p>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label className="form-label">Email address</label>
          <input
            className="form-control mb-3"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            required
          />
          <label className="form-label">Password</label>
          <input
            className="form-control mb-3"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
          <button className="btn btn-primary w-100 py-2 mt-2">Login</button>
        </form>
        <p className="text-secondary text-center mt-4 mb-0">
          New to ExamPortal? <Link to="/signup">Create account</Link>
        </p>
        <div className="demo-credentials mt-4">
          <small className="fw-semibold">Demo accounts</small>
          <small>Admin: admin@examportal.com / Admin@123</small>
          <small>Teacher: teacher@examportal.com / Teacher@123</small>
          <small>Student: student@examportal.com / Student@123</small>
        </div>
      </div>
    </div>
  );
}
