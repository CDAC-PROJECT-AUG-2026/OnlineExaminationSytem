import { useMemo, useState } from "react";
import PageHeader from "../../components/PageHeader";
import { useApp } from "../../context/AppContext";

const emptyForm = {
  text: "",
  type: "MCQ",
  marks: 1,
  subject: "General",
  options: ["", "", "", ""],
  correctAnswer: "",
};

export default function QuestionBank() {
  const { questions, addQuestion, updateQuestion, deleteQuestion } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const filtered = useMemo(
    () =>
      questions.filter((q) =>
        `${q.text} ${q.subject} ${q.type}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [questions, search],
  );

  function submit(event) {
    event.preventDefault();
    const payload = {
      ...form,
      marks: Number(form.marks),
      options: form.type === "MCQ" ? form.options.filter(Boolean) : [],
      correctAnswer: form.type === "MCQ" ? form.correctAnswer : "",
    };
    if (
      payload.type === "MCQ" &&
      (payload.options.length < 2 || !payload.correctAnswer)
    )
      return setMessage(
        "Add at least two options and choose the correct answer.",
      );
    if (editingId) updateQuestion({ ...payload, id: editingId });
    else addQuestion(payload);
    setForm(emptyForm);
    setEditingId(null);
    setMessage("Question saved successfully.");
  }

  function edit(q) {
    setEditingId(q.id);
    setForm({
      ...q,
      options:
        q.type === "MCQ"
          ? [...q.options, "", "", "", ""].slice(0, 4)
          : ["", "", "", ""],
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div>
      <PageHeader
        title="Question Bank"
        subtitle="Add, edit, search and organize examination questions."
      />
      <div className="row g-4">
        <div className="col-xl-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="mb-3">
                {editingId ? "Edit question" : "Add a question"}
              </h5>
              {message && (
                <div className="alert alert-info py-2">{message}</div>
              )}
              <form onSubmit={submit}>
                <label className="form-label">Question text</label>
                <textarea
                  className="form-control mb-3"
                  rows="3"
                  value={form.text}
                  onChange={(e) => setForm({ ...form, text: e.target.value })}
                  required
                />
                <div className="row">
                  <div className="col-6">
                    <label className="form-label">Type</label>
                    <select
                      className="form-select mb-3"
                      value={form.type}
                      onChange={(e) =>
                        setForm({ ...form, type: e.target.value })
                      }
                    >
                      <option>MCQ</option>
                      <option>Text</option>
                    </select>
                  </div>
                  <div className="col-6">
                    <label className="form-label">Marks</label>
                    <input
                      className="form-control mb-3"
                      type="number"
                      min="1"
                      value={form.marks}
                      onChange={(e) =>
                        setForm({ ...form, marks: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>
                <label className="form-label">Subject / topic</label>
                <input
                  className="form-control mb-3"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  required
                />
                {form.type === "MCQ" && (
                  <>
                    <label className="form-label">Options</label>
                    {form.options.map((option, i) => (
                      <input
                        key={i}
                        className="form-control mb-2"
                        placeholder={`Option ${i + 1}`}
                        value={option}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            options: form.options.map((v, index) =>
                              index === i ? e.target.value : v,
                            ),
                          })
                        }
                        required={i < 2}
                      />
                    ))}
                    <label className="form-label mt-2">Correct answer</label>
                    <select
                      className="form-select mb-3"
                      value={form.correctAnswer}
                      onChange={(e) =>
                        setForm({ ...form, correctAnswer: e.target.value })
                      }
                      required
                    >
                      <option value="">Select correct option</option>
                      {form.options.filter(Boolean).map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </>
                )}
                <div className="d-flex gap-2">
                  <button className="btn btn-primary">
                    {editingId ? "Update question" : "Save question"}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-light border"
                      onClick={() => {
                        setForm(emptyForm);
                        setEditingId(null);
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="col-xl-7">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-0">
              <div className="p-3 d-flex flex-wrap justify-content-between gap-2">
                <h5 className="mb-0">
                  All questions{" "}
                  <span className="text-secondary fs-6">
                    ({filtered.length})
                  </span>
                </h5>
                <input
                  className="form-control search-input"
                  placeholder="Search questions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Question</th>
                      <th>Type</th>
                      <th>Marks</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((q) => (
                      <tr key={q.id}>
                        <td className="small text-secondary">{q.id}</td>
                        <td>
                          <div className="question-cell">{q.text}</div>
                          <small className="text-secondary">{q.subject}</small>
                        </td>
                        <td>{q.type}</td>
                        <td>{q.marks}</td>
                        <td>
                          <div className="d-flex gap-1">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => edit(q)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() =>
                                window.confirm("Delete this question?") &&
                                deleteQuestion(q.id)
                              }
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {!filtered.length && (
                      <tr>
                        <td
                          colSpan="5"
                          className="text-center py-4 text-secondary"
                        >
                          No matching questions.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
