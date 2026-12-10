import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../components/PageHeader";

export default function Precheck() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cameraStatus, setCameraStatus] = useState("Not checked");
  const [message, setMessage] = useState("");
  async function checkCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraStatus("Unavailable");
      setMessage(
        "Camera permission is not supported in this browser or context.",
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      stream.getTracks().forEach((track) => track.stop());
      setCameraStatus("Permission granted");
      setMessage(
        "Camera and microphone permissions were granted. Face detection is not part of this frontend demo.",
      );
    } catch {
      setCameraStatus("Permission denied");
      setMessage(
        "Allow camera and microphone access in your browser settings, then try again.",
      );
    }
  }
  return (
    <div>
      <PageHeader
        title="Secure exam pre-check"
        subtitle="Complete the browser checks before entering the exam room."
      />
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          {[
            ["Browser compatibility", "Chrome / Edge supported", "Ready"],
            [
              "Internet connection",
              "Browser reports online",
              "navigator.onLine" in navigator
                ? navigator.onLine
                  ? "Connected"
                  : "Offline"
                : "Unknown",
            ],
            ["Camera & microphone", "Permission check", ""],
          ].map(([title, desc, status]) => (
            <div
              className="precheck-row d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 border-bottom"
              key={title}
            >
              <div>
                <strong>{title}</strong>
                <div className="small text-secondary">{desc}</div>
              </div>
              <span className="badge text-bg-light border">
                {title.startsWith("Camera") ? cameraStatus : status}
              </span>
            </div>
          ))}
          <button
            className="btn btn-outline-primary mt-4"
            onClick={checkCamera}
          >
            Check camera & microphone
          </button>
          {message && <p className="small text-secondary mt-3">{message}</p>}
          <div className="alert alert-info mt-4 mb-0">
            AI face verification and multi-person detection are placeholders.
            They require a separate approved service/backend.
          </div>
          <div className="d-flex gap-2 mt-4">
            <Link to={`/student/exams/${id}`} className="btn btn-light border">
              Back
            </Link>
            <button
              className="btn btn-primary"
              onClick={() => navigate(`/student/exams/${id}/attempt`)}
            >
              Enter demo exam room
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
