import PageHeader from "../../components/PageHeader";
import { useApp } from "../../context/AppContext";

export default function TeacherResults() {
  const { results } = useApp();
  return (
    <div>
      <PageHeader
        title="Results & submissions"
        subtitle="Review the available demo result records."
      />
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Student</th>
                <th>Exam</th>
                <th>Score</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.id}>
                  <td>{r.student}</td>
                  <td>{r.exam}</td>
                  <td>
                    {r.score}/{r.total}
                  </td>
                  <td>{r.date}</td>
                  <td>{r.status}</td>
                </tr>
              ))}
              {!results.length && (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-secondary">
                    No submissions available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
