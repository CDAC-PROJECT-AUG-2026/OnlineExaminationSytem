import { Link } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { useApp } from "../../context/AppContext";

export default function AdminDashboard() {
  const { users, exams, results } = useApp();
  return (
    <div>
      <PageHeader
        title="Admin dashboard"
        subtitle="Monitor users, examinations and system activity."
        action={
          <Link to="/admin/users" className="btn btn-primary">
            Manage users
          </Link>
        }
      />
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <StatCard
            label="Total users"
            value={users.length}
            note="All roles"
            icon="♙"
          />
        </div>
        <div className="col-md-3">
          <StatCard
            label="Students"
            value={users.filter((u) => u.role === "Student").length}
            icon="♧"
          />
        </div>
        <div className="col-md-3">
          <StatCard
            label="Teachers"
            value={users.filter((u) => u.role === "Teacher").length}
            icon="♙"
          />
        </div>
        <div className="col-md-3">
          <StatCard
            label="Exams"
            value={exams.length}
            note={`${results.length} demo results`}
            icon="▣"
          />
        </div>
      </div>
      <div className="row g-3">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5>User management</h5>
              <p className="text-secondary">
                View, disable, enable or remove student and teacher accounts.
              </p>
              <Link to="/admin/users" className="btn btn-outline-primary">
                Open users
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5>Exam management</h5>
              <p className="text-secondary">
                Review published and draft examinations.
              </p>
              <Link to="/admin/exams" className="btn btn-outline-primary">
                Open exams
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
