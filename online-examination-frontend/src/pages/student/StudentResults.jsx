import PageHeader from "../../components/PageHeader";
import { useApp } from "../../context/AppContext";

export default function StudentResults() {
  const { currentUser, results } = useApp();
  const mine = results.filter((r) => r.student === currentUser?.name);
  return (
    <div>
      <PageHeader
        title="My Results"
        subtitle="Review your submitted examination scores."
      />
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Exam</th>
                <th>Date</th>
                <th>Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mine.map((r) => (
                <tr key={r.id}>
                  <td className="fw-semibold">{r.exam}</td>
                  <td>{r.date}</td>
                  <td>
                    {r.score} / {r.total}
                  </td>
                  <td>
                    <span
                      className={`badge ${r.status === "Passed" ? "text-bg-success-subtle text-success" : "text-bg-warning-subtle text-warning"}`}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
              {!mine.length && (
                <tr>
                  <td colSpan="4" className="text-center text-secondary py-5">
                    No results yet. Complete an exam to see your score.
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
