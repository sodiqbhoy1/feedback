import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import LandingPage from './pages/LandingPage';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import DashboardLayout from './layouts/DashboardLayout';
import LecturerDashboard from './pages/LecturerDashboard';
import StudentDashboard from './pages/StudentDashboard';

// Mock Protected Route Component
const ProtectedRoute = ({ children }) => {
  // In a real app, check for authentication token here
  const isAuthenticated = true; 
  return isAuthenticated ? children : <Navigate to="/signin" />;
};

function App() {
  return (

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected Lecturer Routes */}
        <Route path="/dashboard/lecturer" element={<ProtectedRoute><DashboardLayout role="lecturer" /></ProtectedRoute>}>
           <Route index element={<LecturerDashboard />} />
           <Route path="create-topic" element={<LecturerDashboard />} />
        </Route>

        {/* Protected Student Routes */}
        <Route path="/dashboard/student" element={<ProtectedRoute><DashboardLayout role="student" /></ProtectedRoute>}>
           <Route index element={<StudentDashboard />} />
           <Route path="grades" element={<StudentDashboard />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

  );
}

export default App;
