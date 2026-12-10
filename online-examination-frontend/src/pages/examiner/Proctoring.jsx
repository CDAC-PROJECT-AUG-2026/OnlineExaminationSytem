import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";

const candidates = [
  ["Candidate 104", "0", "Camera active", "success"],
  ["Candidate 107", "2", "Review flag", "warning"],
  ["Candidate 109", "5", "Session locked", "danger"],
  ["Candidate 112", "1", "Review flag", "warning"],
];

export default function Proctoring() {
  return (
    <div>
      <PageHeader
        title="Live Proctoring"
        subtitle="Demonstration view of candidate status and security events."
      />
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <StatCard
            label="Active candidates"
            value="48"
            note="Sample dashboard data"
            icon="◉"
          />
        </div>
        <div className="col-md-4">
          <StatCard
            label="AI anomalies"
            value="03"
            note="Simulated sample data"
            icon="!"
          />
        </div>
        <div className="col-md-4">
          <StatCard
            label="Auto-exited"
            value="01"
            note="Simulated sample data"
            icon="↗"
          />
        </div>
      </div>
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="mb-3">Candidate status</h5>
              <div className="row g-3">
                {candidates.map(([name, count, status, color]) => (
                  <div className="col-md-6" key={name}>
                    <div className="candidate-card p-3">
                      <div className="d-flex justify-content-between">
                        <strong>{name}</strong>
                        <span className={`badge text-bg-${color}`}>
                          {count} warnings
                        </span>
                      </div>
                      <small className="text-secondary">{status}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5>Violation log</h5>
              {[
                ["14:12:05", "U109", "Tab switch"],
                ["14:15:40", "U107", "Multiple faces"],
                ["14:18:22", "U104", "Gaze diverted"],
              ].map((row) => (
                <div
                  className="py-3 border-bottom small d-flex justify-content-between gap-2"
                  key={row.join("-")}
                >
                  <span className="text-secondary">{row[0]}</span>
                  <strong>{row[1]}</strong>
                  <span>{row[2]}</span>
                </div>
              ))}
              <small className="text-secondary d-block mt-3">
                Sample records only. Real monitoring requires backend event
                ingestion and an approved proctoring solution.
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
