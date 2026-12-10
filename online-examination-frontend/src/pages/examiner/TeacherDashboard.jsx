import { Link } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { useApp } from "../../context/AppContext";

export default function TeacherDashboard() {
  const { questions, exams, results } = useApp();
  return (
    <div>
      <PageHeader
        title="Examiner dashboard"
        subtitle="Create assessments and review student performance."
        action={
          <Link to="/teacher/create-exam" className="btn btn-primary">
            Create exam
          </Link>
        }
      />
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <StatCard
            label="Question bank"
            value={questions.length}
            note="Total questions"
            icon="▤"
          />
        </div>
        <div className="col-md-4">
          <StatCard
            label="Published exams"
            value={exams.filter((e) => e.status === "Published").length}
            note="Visible to students"
            icon="▣"
          />
        </div>
        <div className="col-md-4">
          <StatCard
            label="Submissions"
            value={results.length}
            note="Demo result records"
            icon="✓"
          />
        </div>
      </div>
      <div className="row g-3">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h5>Question bank</h5>
              <p className="text-secondary">
                Create and maintain reusable questions for your assessments.
              </p>
              <Link to="/teacher/questions" className="btn btn-outline-primary">
                Manage questions
              </Link>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h5>Live proctoring</h5>
              <p className="text-secondary">
                Review the demonstration candidate status and violation
                timeline.
              </p>
              <Link
                to="/teacher/proctoring"
                className="btn btn-outline-primary"
              >
                Open monitor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
