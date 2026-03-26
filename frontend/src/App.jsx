import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import JobList from "./pages/jobs/JobList";
import CreateJob from "./pages/jobs/CreateJob";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import RecruiterDashboard from "./pages/dashboard/RecruiterDashboard";
import SeekerDashboard from "./pages/dashboard/SeekerDashboard";
import Application from "./pages/applications/Application";
import Companies from "./pages/companies/Companies";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ className: "text-sm font-medium" }} />
      <Routes>
        {/* Public auth routes (no layout) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected routes with layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/jobs" replace />} />
          <Route path="/jobs" element={<JobList />} />
          <Route path="/companies" element={<Companies />} />

          <Route path="/jobs/create" element={
            <ProtectedRoute role="recruiter"><CreateJob /></ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
          } />

          <Route path="/recruiter" element={
            <ProtectedRoute role="recruiter"><RecruiterDashboard /></ProtectedRoute>
          } />

          <Route path="/seeker" element={
            <ProtectedRoute role="seeker"><SeekerDashboard /></ProtectedRoute>
          } />

          <Route path="/applications" element={
            <ProtectedRoute><Application /></ProtectedRoute>
          } />
        </Route>

        <Route path="*" element={<Navigate to="/jobs" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
