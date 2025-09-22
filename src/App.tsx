import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

// Portal Components
import PublicPortal from './pages/public/HomePage';
import HealthcarePortal from './pages/healthcare/Dashboard';
import AdminPortal from './pages/admin/AdminDashboard';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import SubscriptionPlan from './pages/auth/SubscriptionPlan';
import SubmissionForm from './pages/public/SubmissionForm';
import ThankYou from './pages/public/ThankYou';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Routes>
            {/* PUBLIC PORTAL - No Authentication Required */}
            <Route path="/" element={<PublicPortal />} />
            <Route path="/submit" element={<SubmissionForm />} />
            <Route path="/thank-you" element={<ThankYou />} />
            
            {/* AUTHENTICATION */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/subscription" element={<SubscriptionPlan />} />
            
            {/* HEALTHCARE SAAS PORTAL - Subscription Required */}
            <Route path="/healthcare/*" element={
              <ProtectedRoute requiredRole="HEALTHCARE_PROFESSIONAL">
                <HealthcarePortal />
              </ProtectedRoute>
            } />
            
            {/* ADMIN PORTAL - Admin Access Only */}
            <Route path="/admin/*" element={
              <ProtectedRoute requiredRole="ADMIN">
                <AdminPortal />
              </ProtectedRoute>
            } />
            
            {/* Redirect unknown routes */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;