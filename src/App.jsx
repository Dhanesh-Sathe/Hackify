import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { loadAuth, clearAuth } from './lib/auth.js';
import NavBar from './components/NavBar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Auth/Login.jsx';
import Register from './pages/Auth/Register.jsx';
import VerifyOtp from './pages/Auth/VerifyOtp.jsx';
import ForgotPassword from './pages/Auth/ForgotPassword.jsx';
import ResetPassword from './pages/Auth/ResetPassword.jsx';
import ResendOtp from './pages/Auth/ResendOtp.jsx';
import StudentDashboard from './pages/Student/StudentDashboard.jsx';
import AdminDashboard from './pages/Admin/AdminDashboard.jsx';
import FacultyDashboard from './pages/Faculty/FacultyDashboard.jsx';
import ChangePassword from './pages/ChangePassword.jsx';
import NotFound from './pages/NotFound.jsx';

function DashboardContent({ auth }) {
  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  switch (auth.user.role) {
    case 'student':
      return <StudentDashboard user={auth.user} />;
    case 'admin':
      return <AdminDashboard user={auth.user} />;
    case 'faculty':
      return <FacultyDashboard user={auth.user} />;
    default:
      return (
        <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200">
          <h1 className="text-3xl font-semibold text-slate-900">Unsupported role</h1>
          <p className="mt-2 text-slate-600">Your account role is not supported by the frontend.</p>
        </div>
      );
  }
}

function App() {
  const [auth, setAuth] = useState(loadAuth());

  const handleLogout = () => {
    clearAuth();
    setAuth(null);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <NavBar user={auth?.user} onLogout={handleLogout} />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login onLogin={setAuth} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/resend-otp" element={<ResendOtp />} />
            <Route path="/dashboard" element={<ProtectedRoute user={auth?.user}><DashboardContent auth={auth} /></ProtectedRoute>} />
            <Route path="/change-password" element={<ProtectedRoute user={auth?.user}><ChangePassword /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
