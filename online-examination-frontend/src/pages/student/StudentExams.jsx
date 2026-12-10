import { Link } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { useApp } from "../../context/AppContext";

export default function StudentExams() {
  const { exams } = useApp();
  const available = exams.filter((exam) => exam.status === "Published");
  return (
    <div>
      <PageHeader
        title="My Exams"
        subtitle="Browse published assessments and upcoming tests."
      />
      <div className="row g-3">
        {available.map((exam) => (
          <div className="col-md-6 col-xl-4" key={exam.id}>
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body p-4">
                <span className="badge text-bg-success-subtle text-success mb-3">
                  Published
                </span>
                <h5>{exam.title}</h5>
                <p className="text-secondary small">{exam.subject}</p>
                <div className="d-flex justify-content-between small border-top pt-3">
                  <span>Duration</span>
                  <strong>{exam.duration} min</strong>
                </div>
                <div className="d-flex justify-content-between small mt-2">
                  <span>Total marks</span>
                  <strong>{exam.totalMarks}</strong>
                </div>
                <div className="d-flex justify-content-between small mt-2">
                  <span>Exam window</span>
                  <strong>
                    {exam.startDate} – {exam.endDate}
                  </strong>
                </div>
                <Link
                  className="btn btn-primary w-100 mt-4"
                  to={`/student/exams/${exam.id}`}
                >
                  View exam
                </Link>
              </div>
            </div>
          </div>
        ))}
        {!available.length && (
          <div className="col-12">
            <div className="empty-state">No exams have been published yet.</div>
          </div>
        )}
      </div>
    </div>
  );
}
