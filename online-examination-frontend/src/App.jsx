import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/auth/Landing";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentExams from "./pages/student/StudentExams";
import ExamDetails from "./pages/student/ExamDetails";
import Precheck from "./pages/student/Precheck";
import ExamAttempt from "./pages/student/ExamAttempt";
import StudentResults from "./pages/student/StudentResults";
import TeacherDashboard from "./pages/examiner/TeacherDashboard";
import QuestionBank from "./pages/examiner/QuestionBank";
import CreateExam from "./pages/examiner/CreateExam";
import TeacherExams from "./pages/examiner/TeacherExams";
import Proctoring from "./pages/examiner/Proctoring";
import TeacherResults from "./pages/examiner/TeacherResults";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageExams from "./pages/admin/ManageExams";
import Audit from "./pages/admin/Audit";
import { useApp } from "./context/AppContext";

function HomeRedirect() {
  const { currentUser } = useApp();
  return <Navigate to={currentUser ? `/${currentUser.role.toLowerCase()}` : "/home"} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/home" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<ProtectedRoute allowedRoles={["Student"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/exams" element={<StudentExams />} />
          <Route path="/student/exams/:id" element={<ExamDetails />} />
          <Route path="/student/exams/:id/precheck" element={<Precheck />} />
          <Route path="/student/exams/:id/attempt" element={<ExamAttempt />} />
          <Route path="/student/results" element={<StudentResults />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["Teacher"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/teacher/questions" element={<QuestionBank />} />
          <Route path="/teacher/create-exam" element={<CreateExam />} />
          <Route path="/teacher/exams" element={<TeacherExams />} />
          <Route path="/teacher/proctoring" element={<Proctoring />} />
          <Route path="/teacher/results" element={<TeacherResults />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/exams" element={<ManageExams />} />
          <Route path="/admin/audit" element={<Audit />} />
        </Route>
      </Route>

      <Route path="*" element={<HomeRedirect />} />
    </Routes>
  );
}