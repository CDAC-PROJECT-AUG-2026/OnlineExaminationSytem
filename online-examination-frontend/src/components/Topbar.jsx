 import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Topbar() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="topbar d-flex align-items-center justify-content-between px-3 px-lg-4">
      <Link to="/" className="brand text-decoration-none"><span className="brand-mark">E</span> ExamPortal</Link>
      <div className="d-flex align-items-center gap-3">
        <span className="small text-secondary d-none d-sm-inline">{currentUser?.name}</span>
        <span className="badge rounded-pill text-bg-light border">{currentUser?.role}</span>
        <button className="btn btn-sm btn-outline-secondary" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
}