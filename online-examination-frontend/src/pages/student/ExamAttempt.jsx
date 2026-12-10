import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { useApp } from "../../context/AppContext";

export default function ExamAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { exams, questions, currentUser, addResult } = useApp();
  const exam = exams.find((item) => item.id === id);
  const examQuestions = useMemo(
    () => questions.filter((q) => exam?.questionIds.includes(q.id)),
    [questions, exam],
  );
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [seconds, setSeconds] = useState((exam?.duration || 1) * 60);
  const [submitted, setSubmitted] = useState(false);

  function submitExam() {
    if (submitted) return;
    setSubmitted(true);
    const correct = examQuestions
      .filter((q) => q.type === "MCQ" && answers[q.id] === q.correctAnswer)
      .reduce((sum, q) => sum + Number(q.marks), 0);
    const total = examQuestions.reduce((sum, q) => sum + Number(q.marks), 0);
    addResult({
      student: currentUser.name,
      exam: exam.title,
      score: correct,
      total,
      status: total && correct / total >= 0.4 ? "Passed" : "Needs review",
      date: new Date().toISOString().slice(0, 10),
    });
    navigate("/student/results");
  }

  useEffect(() => {
    if (submitted || !exam) return undefined;
    const timer = setInterval(
      () =>
        setSeconds((old) => {
          if (old <= 1) {
            clearInterval(timer);
            return 0;
          }
          return old - 1;
        }),
      1000,
    );
    return () => clearInterval(timer);
  }, [submitted, exam]);

  useEffect(() => {
    if (seconds === 0 && !submitted) submitExam();
  }, [seconds, submitted]);

  if (!exam)
    return (
      <div className="alert alert-warning">
        Exam not found. <Link to="/student/exams">Go back</Link>
      </div>
    );
  if (!examQuestions.length)
    return (
      <div className="alert alert-warning">
        This exam has no available questions yet.
      </div>
    );
  const question = examQuestions[current];
  const answeredCount = Object.keys(answers).length;
  const formatTime = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div>
      <PageHeader
        title={exam.title}
        subtitle={`Question ${current + 1} of ${examQuestions.length}`}
        action={
          <span
            className={`badge ${seconds < 60 ? "text-bg-danger" : "text-bg-primary"} fs-6`}
          >
            Time: {formatTime}
          </span>
        }
      />
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between mb-4">
                <span className="badge text-bg-light border">
                  Question {current + 1}
                </span>
                <span className="small text-secondary">
                  {question.marks} marks
                </span>
              </div>
              <h5 className="mb-4">{question.text}</h5>
              {question.type === "MCQ" ? (
                question.options.map((option) => (
                  <label
                    className={`option-label d-flex align-items-center gap-3 p-3 mb-2 ${answers[question.id] === option ? "selected" : ""}`}
                    key={option}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      checked={answers[question.id] === option}
                      onChange={() =>
                        setAnswers({ ...answers, [question.id]: option })
                      }
                    />
                    {option}
                  </label>
                ))
              ) : (
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Write your answer..."
                  value={answers[question.id] || ""}
                  onChange={(e) =>
                    setAnswers({ ...answers, [question.id]: e.target.value })
                  }
                />
              )}
              <div className="d-flex justify-content-between mt-4">
                <button
                  className="btn btn-light border"
                  disabled={current === 0}
                  onClick={() => setCurrent((v) => v - 1)}
                >
                  Previous
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    setCurrent((v) => Math.min(v + 1, examQuestions.length - 1))
                  }
                  disabled={current === examQuestions.length - 1}
                >
                  Save & Next
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h6>Question palette</h6>
              <div className="question-palette mt-3">
                {examQuestions.map((q, index) => (
                  <button
                    key={q.id}
                    className={`btn ${current === index ? "btn-primary" : answers[q.id] ? "btn-success" : "btn-outline-secondary"}`}
                    onClick={() => setCurrent(index)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              <div className="small text-secondary mt-3">
                {answeredCount} of {examQuestions.length} answered
              </div>
              <button
                className="btn btn-danger w-100 mt-4"
                onClick={() => {
                  if (window.confirm("Submit your exam now?")) submitExam();
                }}
              >
                Finish & submit
              </button>
              <small className="text-secondary d-block mt-2">
                This is a frontend demonstration; results are calculated locally
                for MCQs only.
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
