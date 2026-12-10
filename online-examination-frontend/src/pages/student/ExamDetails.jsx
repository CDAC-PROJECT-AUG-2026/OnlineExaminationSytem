import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { useApp } from "../../context/AppContext";

export default function ExamDetails() {
  const { id } = useParams();
  const { exams } = useApp();
  const exam = exams.find((item) => item.id === id);
  const [consent, setConsent] = useState(false);
  const navigate = useNavigate();
  if (!exam)
    return (
      <div className="alert alert-warning">
        Exam not found. <Link to="/student/exams">Go back</Link>
      </div>
    );
  return (
    <div>
      <PageHeader title="Exam instructions" subtitle={exam.title} />
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="mb-3">Before you begin</h5>
              <ul className="instruction-list">
                <li>
                  Read each question carefully before selecting an answer.
                </li>
                <li>
                  The examination has a fixed timer of {exam.duration} minutes.
                </li>
                <li>
                  Do not refresh or close the exam window while attempting.
                </li>
                <li>Submit your answers before the timer reaches zero.</li>
                <li>Unanswered questions receive zero marks in this demo.</li>
              </ul>
              <div className="form-check border rounded-3 p-3 ps-5 mt-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="consent"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="consent">
                  I have read the instructions and agree to the examination and
                  proctoring notice.
                </label>
              </div>
              <button
                className="btn btn-primary mt-4"
                disabled={!consent}
                onClick={() => navigate(`/student/exams/${id}/precheck`)}
              >
                Continue to secure pre-check
              </button>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h6>Exam summary</h6>
              <h3 className="text-primary mt-3">{exam.duration} min</h3>
              <small className="text-secondary">Duration</small>
              <hr />
              <h3>{exam.questionIds.length}</h3>
              <small className="text-secondary">Questions</small>
              <hr />
              <h3>{exam.totalMarks}</h3>
              <small className="text-secondary">Total marks</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
