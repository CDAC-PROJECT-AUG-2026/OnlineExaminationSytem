import PageHeader from "../../components/PageHeader";
import { useApp } from "../../context/AppContext";

export default function TeacherExams() {
  const { exams, saveExam } = useApp();
  function publish(exam) {
    saveExam({ ...exam, status: "Published" });
  }
  return (
    <div>
      <PageHeader
        title="Published Exams"
        subtitle="Review draft assessments and publish them when ready."
      />
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Exam</th>
                <th>Duration</th>
                <th>Questions</th>
                <th>Marks</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {exams.map((exam) => (
                <tr key={exam.id}>
                  <td>
                    <strong>{exam.title}</strong>
                    <small className="d-block text-secondary">
                      {exam.subject}
                    </small>
                  </td>
                  <td>{exam.duration} min</td>
                  <td>{exam.questionIds.length}</td>
                  <td>{exam.totalMarks}</td>
                  <td>
                    <span
                      className={`badge ${exam.status === "Published" ? "text-bg-success-subtle text-success" : "text-bg-warning-subtle text-warning"}`}
                    >
                      {exam.status}
                    </span>
                  </td>
                  <td>
                    {exam.status === "Draft" ? (
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => publish(exam)}
                      >
                        Publish
                      </button>
                    ) : (
                      <span className="small text-secondary">Live</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
