import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { useApp } from "../../context/AppContext";

export default function CreateExam() {
  const { questions, saveExam, currentUser } = useApp();
  const [form, setForm] = useState({
    title: "",
    subject: "General",
    duration: 30,
    startDate: "",
    endDate: "",
    questionIds: [],
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const totalMarks = useMemo(
    () =>
      questions
        .filter((q) => form.questionIds.includes(q.id))
        .reduce((sum, q) => sum + Number(q.marks), 0),
    [questions, form.questionIds],
  );
  function toggle(id) {
    setForm((old) => ({
      ...old,
      questionIds: old.questionIds.includes(id)
        ? old.questionIds.filter((x) => x !== id)
        : [...old.questionIds, id],
    }));
  }
  function submit(event) {
    event.preventDefault();
    if (!form.questionIds.length)
      return setError("Select at least one question.");
    if (form.endDate && form.startDate && form.endDate < form.startDate)
      return setError("End date cannot be before start date.");
    saveExam({
      ...form,
      duration: Number(form.duration),
      totalMarks,
      status: "Draft",
      createdBy: currentUser.id,
    });
    navigate("/teacher/exams");
  }
  return (
    <div>
      <PageHeader
        title="Create Exam"
        subtitle="Configure exam details and select questions from your question bank."
      />
      <form onSubmit={submit} className="row g-4">
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="mb-3">Exam details</h5>
              {error && <div className="alert alert-danger py-2">{error}</div>}
              <label className="form-label">Exam name</label>
              <input
                className="form-control mb-3"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
              <label className="form-label">Subject</label>
              <input
                className="form-control mb-3"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
              />
              <label className="form-label">Duration (minutes)</label>
              <input
                className="form-control mb-3"
                type="number"
                min="1"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                required
              />
              <div className="row">
                <div className="col-6">
                  <label className="form-label">Start date</label>
                  <input
                    className="form-control mb-3"
                    type="date"
                    value={form.startDate}
                    onChange={(e) =>
                      setForm({ ...form, startDate: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="col-6">
                  <label className="form-label">End date</label>
                  <input
                    className="form-control mb-3"
                    type="date"
                    value={form.endDate}
                    onChange={(e) =>
                      setForm({ ...form, endDate: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className="bg-light rounded-3 p-3 mb-3 d-flex justify-content-between">
                <span>Selected questions</span>
                <strong>{form.questionIds.length}</strong>
              </div>
              <div className="bg-light rounded-3 p-3 mb-3 d-flex justify-content-between">
                <span>Total marks</span>
                <strong>{totalMarks}</strong>
              </div>
              <button className="btn btn-primary w-100">Save as draft</button>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5>Select questions</h5>
              <p className="small text-secondary">
                Choose questions from your question bank.
              </p>
              {questions.map((q) => (
                <label
                  className="select-question d-flex gap-3 align-items-start p-3 mb-2"
                  key={q.id}
                >
                  <input
                    className="form-check-input mt-1"
                    type="checkbox"
                    checked={form.questionIds.includes(q.id)}
                    onChange={() => toggle(q.id)}
                  />
                  <span className="flex-grow-1">
                    <strong>{q.text}</strong>
                    <small className="d-block text-secondary">
                      {q.subject} · {q.type} · {q.marks} marks
                    </small>
                  </span>
                </label>
              ))}
              {!questions.length && (
                <p className="text-secondary">
                  Add questions before creating an exam.
                </p>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
