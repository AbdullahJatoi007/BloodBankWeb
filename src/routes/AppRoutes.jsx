/**
 * Application Routes
 * 
 * This file contains all the routing logic for the application.
 * It defines protected routes, public routes, and route guards.
 */

import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthHook } from '../hooks/useAuth';

// Lazy load page components for better performance
const LandingPage = React.lazy(() => import('../pages/LandingPage/LandingPage'));
const Home = React.lazy(() => import('../pages/Home/Home'));
const BloodBanks = React.lazy(() => import('../pages/BloodBanks/BloodBanks'));
const BloodRequests = React.lazy(() => import('../pages/BloodRequests/BloodRequests'));
const Camps = React.lazy(() => import('../pages/Camps/Camps'));
const Profile = React.lazy(() => import('../pages/Profile/Profile'));
const Login = React.lazy(() => import('../pages/Auth/Login'));
const Signup = React.lazy(() => import('../pages/Auth/Signup'));
const TermsAndConditions = React.lazy(() => import('../pages/Terms/TermsAndConditions'));
const PrivacyPolicy = React.lazy(() => import('../pages/Terms/PrivacyPolicy'));
const NotFound = React.lazy(() => import('../pages/NotFound/NotFound'));

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-600 mx-auto mb-4"></div>
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
);

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuthHook();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Public Route Component (redirects to home if already logged in)
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuthHook();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (user) {
    return <Navigate to="/home" replace />;
  }

  return children;
};

// Main App Routes Component
const AppRoutes = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* Landing Page - Public */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Authentication Routes - Public (redirect if logged in) */}
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } 
        />
        <Route 
          path="/signup" 
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          } 
        />
        
        {/* Legal Pages - Public */}
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        
        {/* Protected Routes - Require Authentication */}
        <Route 
          path="/home" 
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/blood-banks" 
          element={
            <ProtectedRoute>
              <BloodBanks />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/blood-requests" 
          element={
            <ProtectedRoute>
              <BloodRequests />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/camps" 
          element={
            <ProtectedRoute>
              <Camps />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
        
        {/* 404 Not Found Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
