import PageHeader from "../../components/PageHeader";

const events = [
  ["14:12:05", "Candidate U109", "Tab switch", "Auto-submit policy", "Closed"],
  ["14:15:40", "Candidate U107", "Multiple faces", "Warning 4/5", "Review"],
  ["14:18:22", "Candidate U104", "Gaze diverted", "Warning 2/5", "Open"],
  ["14:22:10", "Candidate U102", "Fullscreen exit", "Warning 1/5", "Open"],
];

export default function Audit() {
  return (
    <div>
      <PageHeader
        title="Audit & Monitoring"
        subtitle="Sample security event history for demonstration."
      />
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Time</th>
                <th>Candidate</th>
                <th>Event</th>
                <th>Action</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {events.map((row) => (
                <tr key={row.join("-")}>
                  {row.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="alert alert-info mt-3">
        These are static sample events. A production audit trail must be
        recorded and protected by the backend with server-side timestamps and
        access controls.
      </div>
    </div>
  );
}
