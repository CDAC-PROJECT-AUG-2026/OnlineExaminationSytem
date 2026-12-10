import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="landing-page">
      <nav className="navbar navbar-expand-lg bg-white border-bottom">
        <div className="container py-2">
          <Link to="/" className="brand text-decoration-none">
            <span className="brand-mark">E</span> ExamPortal
          </Link>
          <div className="d-flex gap-2">
            <Link to="/login" className="btn btn-outline-primary">
              Login
            </Link>
            <Link to="/signup" className="btn btn-primary">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>
      <section className="container landing-hero py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="badge rounded-pill text-bg-primary-subtle text-primary mb-3">
              ONLINE EXAMINATION SYSTEM
            </span>
            <h1 className="display-4 fw-bold lh-sm">
              Examinations, <span className="text-primary">made simpler.</span>
            </h1>
            <p className="lead text-secondary my-4">
              A single portal for students, examiners and administrators to
              manage secure online assessments.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/signup" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-light border btn-lg">
                Explore Portal
              </Link>
            </div>
            <div className="d-flex gap-4 mt-5 small text-secondary">
              <span>✓ Role-based access</span>
              <span>✓ Instant results</span>
              <span>✓ Exam monitoring</span>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="hero-preview card border-0 shadow-lg p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <strong>Exam overview</strong>
                <span className="badge text-bg-success-subtle text-success">
                  Live preview
                </span>
              </div>
              <div className="row g-3 mb-3">
                <div className="col-6">
                  <div className="preview-tile">
                    <small>Available exams</small>
                    <h2>12</h2>
                    <span>Ready to attempt</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="preview-tile">
                    <small>Average score</small>
                    <h2>82%</h2>
                    <span>Recent performance</span>
                  </div>
                </div>
              </div>
              <div className="border rounded-3 p-3 mb-2">
                <div className="d-flex justify-content-between">
                  <strong>Java Fundamentals</strong>
                  <span className="badge text-bg-primary-subtle text-primary">
                    30 min
                  </span>
                </div>
                <small className="text-secondary">
                  20 questions · 40 marks
                </small>
                <div className="progress mt-3" style={{ height: 6 }}>
                  <div className="progress-bar" style={{ width: "68%" }} />
                </div>
              </div>
              <div className="border rounded-3 p-3">
                <div className="d-flex justify-content-between">
                  <strong>Database Systems</strong>
                  <span className="badge text-bg-warning-subtle text-warning">
                    Upcoming
                  </span>
                </div>
                <small className="text-secondary">
                  15 questions · 30 marks
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container pb-5">
        <div className="row g-3">
          {[
            ["01", "Students", "Attempt exams and track results."],
            ["02", "Examiners", "Build question banks and publish tests."],
            ["03", "Administrators", "Manage users and monitor the system."],
          ].map(([n, t, d]) => (
            <div className="col-md-4" key={n}>
              <div className="card feature-card h-100">
                <div className="card-body p-4">
                  <span className="text-primary fw-bold">{n}</span>
                  <h5 className="mt-3">{t}</h5>
                  <p className="text-secondary mb-0">{d}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
