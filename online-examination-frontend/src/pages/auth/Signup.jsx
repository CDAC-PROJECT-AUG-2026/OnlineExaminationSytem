import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const { signup } = useApp();
  const navigate = useNavigate();

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (form.password.length < 6)
      return setError("Password must contain at least 6 characters.");
    if (form.password !== form.confirmPassword)
      return setError("Passwords do not match.");
    const result = signup(form);
    if (!result.ok) return setError(result.message);
    navigate("/login", {
      state: { message: "Account created. Please log in." },
    });
  }

  return (
    <div className="auth-page">
      <div className="auth-card card border-0 shadow-sm">
        <Link to="/" className="brand text-decoration-none mb-4">
          <span className="brand-mark">E</span> ExamPortal
        </Link>
        <h1 className="h3 fw-bold">Create your account</h1>
        <p className="text-secondary mb-4">
          Register as a student to get started.
        </p>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label className="form-label">Full name</label>
          <input
            className="form-control mb-3"
            name="name"
            value={form.name}
            onChange={change}
            required
            placeholder="Your full name"
          />
          <label className="form-label">Email</label>
          <input
            className="form-control mb-3"
            name="email"
            type="email"
            value={form.email}
            onChange={change}
            required
            placeholder="you@example.com"
          />
          <label className="form-label">Mobile</label>
          <input
            className="form-control mb-3"
            name="mobile"
            type="tel"
            pattern="[0-9]{10}"
            value={form.mobile}
            onChange={change}
            required
            placeholder="10 digit mobile number"
          />
          <div className="row">
            <div className="col-md-6">
              <label className="form-label">Password</label>
              <input
                className="form-control mb-3"
                name="password"
                type="password"
                value={form.password}
                onChange={change}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Confirm password</label>
              <input
                className="form-control mb-3"
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={change}
                required
              />
            </div>
          </div>
          <button className="btn btn-primary w-100 py-2 mt-2">
            Create Account
          </button>
        </form>
        <p className="text-secondary text-center mt-4 mb-0">
          Already registered? <Link to="/login">Login</Link>
        </p>
        <small className="text-secondary mt-3">
          Demo signup creates a Student account. Teacher/Admin accounts are
          provisioned by the admin.
        </small>
      </div>
    </div>
  );
}
