import { Link } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { useApp } from "../../context/AppContext";

export default function StudentDashboard() {
  const { currentUser, exams, results } = useApp();
  const available = exams.filter((exam) => exam.status === "Published");
  const mine = results.filter((r) => r.student === currentUser?.name);
  return (
    <div>
      <PageHeader
        title={`Good day, ${currentUser?.name.split(" ")[0]} 👋`}
        subtitle="Here is your examination overview."
        action={
          <Link to="/student/exams" className="btn btn-primary">
            Explore exams
          </Link>
        }
      />
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <StatCard
            label="Available exams"
            value={available.length}
            note="Published assessments"
            icon="▣"
          />
        </div>
        <div className="col-md-4">
          <StatCard
            label="Completed exams"
            value={mine.length}
            note="Your submissions"
            icon="✓"
          />
        </div>
        <div className="col-md-4">
          <StatCard
            label="Average score"
            value={
              mine.length
                ? `${Math.round(mine.reduce((s, r) => s + (r.score / r.total) * 100, 0) / mine.length)}%`
                : "—"
            }
            note="Based on available results"
            icon="↗"
          />
        </div>
      </div>
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0">Available exams</h5>
            <Link to="/student/exams">View all</Link>
          </div>
          {available.slice(0, 4).map((exam) => (
            <div
              className="exam-row d-flex flex-wrap justify-content-between align-items-center gap-3 py-3 border-top"
              key={exam.id}
            >
              <div>
                <strong>{exam.title}</strong>
                <div className="small text-secondary">
                  {exam.subject} · {exam.duration} minutes · {exam.totalMarks}{" "}
                  marks
                </div>
              </div>
              <Link
                to={`/student/exams/${exam.id}`}
                className="btn btn-sm btn-outline-primary"
              >
                View details
              </Link>
            </div>
          ))}
          {!available.length && (
            <p className="text-secondary mb-0">No published exams yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
