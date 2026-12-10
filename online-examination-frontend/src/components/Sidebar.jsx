import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";

const menus = {
  Student: [
    ["/student", "Overview"], ["/student/exams", "My Exams"], ["/student/results", "Results"]
  ],
  Teacher: [
    ["/teacher", "Overview"], ["/teacher/questions", "Question Bank"], ["/teacher/create-exam", "Create Exam"],
    ["/teacher/exams", "Published Exams"], ["/teacher/proctoring", "Live Proctoring"], ["/teacher/results", "Results"]
  ],
  Admin: [
    ["/admin", "Overview"], ["/admin/users", "Manage Users"], ["/admin/exams", "Manage Exams"], ["/admin/audit", "Audit & Monitoring"]
  ]
};

export default function Sidebar() {
  const { currentUser } = useApp();
  const links = menus[currentUser?.role] || [];
  return (
    <aside className="sidebar p-3">
      <div className="small text-uppercase text-secondary fw-semibold px-3 mb-3">Workspace</div>
      <nav className="nav flex-column gap-1">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to.split("/").length === 2} className={({ isActive }) => `nav-link sidebar-link ${isActive ? "active" : ""}`}>
            <span className="nav-dot">•</span>{label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-note mt-5 p-3">
        <div className="fw-semibold small mb-1">ExamPortal</div>
        <div className="text-secondary small">Online examination workspace</div>
      </div>
    </aside>
  );
}