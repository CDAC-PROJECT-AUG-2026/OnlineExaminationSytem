export default function StatCard({ label, value, note, icon = "◈" }) {
  return (
    <div className="card stat-card h-100">
      <div className="card-body d-flex justify-content-between align-items-start">
        <div>
          <p className="text-secondary small mb-2">{label}</p>
          <h3 className="fw-bold mb-1">{value}</h3>
          {note && <small className="text-secondary">{note}</small>}
        </div>
        <span className="stat-icon">{icon}</span>
      </div>
    </div>
  );
}