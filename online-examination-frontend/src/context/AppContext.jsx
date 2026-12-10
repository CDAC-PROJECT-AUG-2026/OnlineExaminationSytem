import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { seedExams, seedQuestions, seedUsers } from "../data/seedData";

const AppContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() =>
    readStorage("examportal_users", seedUsers),
  );
  const [questions, setQuestions] = useState(() =>
    readStorage("examportal_questions", seedQuestions),
  );
  const [exams, setExams] = useState(() =>
    readStorage("examportal_exams", seedExams),
  );
  const [currentUser, setCurrentUser] = useState(() =>
    readStorage("examportal_session", null),
  );
  const [results, setResults] = useState(() =>
    readStorage("examportal_results", []),
  );

  useEffect(
    () => localStorage.setItem("examportal_users", JSON.stringify(users)),
    [users],
  );
  useEffect(
    () =>
      localStorage.setItem("examportal_questions", JSON.stringify(questions)),
    [questions],
  );
  useEffect(
    () => localStorage.setItem("examportal_exams", JSON.stringify(exams)),
    [exams],
  );
  useEffect(
    () =>
      localStorage.setItem("examportal_session", JSON.stringify(currentUser)),
    [currentUser],
  );
  useEffect(
    () => localStorage.setItem("examportal_results", JSON.stringify(results)),
    [results],
  );

  const login = (email, password) => {
    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email.toLowerCase() &&
        item.password === password,
    );
    if (!user) return { ok: false, message: "Email or password is incorrect." };
    if (!user.active)
      return {
        ok: false,
        message: "This account is disabled. Contact the administrator.",
      };
    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
    setCurrentUser(safeUser);
    return { ok: true, user: safeUser };
  };

  const signup = ({ name, email, mobile, password }) => {
    if (
      users.some((item) => item.email.toLowerCase() === email.toLowerCase())
    ) {
      return {
        ok: false,
        message: "An account with this email already exists.",
      };
    }
    const user = {
      id: `u${Date.now()}`,
      name,
      email,
      mobile,
      password,
      role: "Student",
      active: true,
    };
    setUsers((old) => [...old, user]);
    return { ok: true };
  };

  const logout = () => setCurrentUser(null);
  const addQuestion = (question) =>
    setQuestions((old) => [{ ...question, id: `Q${Date.now()}` }, ...old]);
  const updateQuestion = (updated) =>
    setQuestions((old) => old.map((q) => (q.id === updated.id ? updated : q)));
  const deleteQuestion = (id) =>
    setQuestions((old) => old.filter((q) => q.id !== id));
  const saveExam = (exam) =>
    setExams((old) => {
      const exists = old.some((item) => item.id === exam.id);
      return exists
        ? old.map((item) => (item.id === exam.id ? exam : item))
        : [{ ...exam, id: `E${Date.now()}` }, ...old];
    });
  const updateUser = (id, changes) =>
    setUsers((old) => old.map((u) => (u.id === id ? { ...u, ...changes } : u)));
  const deleteUser = (id) => setUsers((old) => old.filter((u) => u.id !== id));
  const addResult = (result) =>
    setResults((old) => [{ ...result, id: `R${Date.now()}` }, ...old]);

  const value = useMemo(
    () => ({
      users,
      questions,
      exams,
      currentUser,
      results,
      login,
      signup,
      logout,
      addQuestion,
      updateQuestion,
      deleteQuestion,
      saveExam,
      updateUser,
      deleteUser,
      addResult,
    }),
    [users, questions, exams, currentUser, results],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
