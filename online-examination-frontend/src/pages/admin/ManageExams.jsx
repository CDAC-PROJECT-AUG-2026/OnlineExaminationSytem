import PageHeader from "../../components/PageHeader";
import { useApp } from "../../context/AppContext";

export default function ManageExams() {
  const { exams, saveExam } = useApp();
  return (
    <div>
      <PageHeader
        title="Manage Exams"
        subtitle="Review examination status and control publication."
      />
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Exam</th>
                <th>Subject</th>
                <th>Duration</th>
                <th>Marks</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {exams.map((e) => (
                <tr key={e.id}>
                  <td className="fw-semibold">{e.title}</td>
                  <td>{e.subject}</td>
                  <td>{e.duration} min</td>
                  <td>{e.totalMarks}</td>
                  <td>{e.status}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() =>
                        saveExam({
                          ...e,
                          status:
                            e.status === "Published" ? "Draft" : "Published",
                        })
                      }
                    >
                      {e.status === "Published" ? "Unpublish" : "Publish"}
                    </button>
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
