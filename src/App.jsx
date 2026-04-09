import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Faculty from './pages/Faculty';
import Attendance from './pages/Attendance';
import Results from './pages/Results';
import TimeTable from './pages/TimeTable';
import FacultyTimeTable from './pages/FacultyTimeTable';
import FeeDetails from './pages/FeeDetails';
import InternalMarks from './pages/InternalMarks';
import Library from './pages/Library';
import LessonNotes from './pages/LessonNotes';
import UploadNotes from './pages/UploadNotes';
import NoticeBoard from './pages/NoticeBoard';
import LeaveRequest from './pages/LeaveRequest';
import FacultyLeave from './pages/FacultyLeave';
import Payroll from './pages/Payroll';

function App() {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={isAuthenticated ? <MainLayout /> : <Navigate to="/login" replace />}
      >
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="faculty" element={<Faculty />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="results" element={<Results />} />
        <Route path="timetable" element={<TimeTable />} />
        <Route path="faculty-timetable" element={<FacultyTimeTable />} />
        <Route path="fee-details" element={<FeeDetails />} />
        <Route path="internal-marks" element={<InternalMarks />} />
        <Route path="library" element={<Library />} />
        <Route path="lesson-notes" element={<LessonNotes />} />
        <Route path="upload-notes" element={<UploadNotes />} />
        <Route path="notice-board" element={<NoticeBoard />} />
        <Route path="leave-request" element={<LeaveRequest />} />
        <Route path="faculty-leave" element={<FacultyLeave />} />
        <Route path="payroll" element={<Payroll />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
    </Routes>
  );
}

// Main Layout Component
function MainLayout() {
  return (
    <div className="main-layout">
      <Navbar />
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '20px', width: '100%' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default App
