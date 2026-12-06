import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import AdminLayout from '../components/admin/layout/AdminLayout';

// Public pages
import HomePage from '../pages/public/HomePage';
import NotFoundPage from '../pages/public/NotFoundPage';
import AdminLogin from '../pages/admin/AdminLogin';

// Protected admin pages (strictly aligned with live public portfolio sections)
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminHeroSettings from '../pages/admin/AdminHeroSettings';
import AdminAbout from '../pages/admin/AdminAbout';
import AdminProjects from '../pages/admin/AdminProjects';
import AdminSkills from '../pages/admin/AdminSkills';
import AdminExperience from '../pages/admin/AdminExperience';
import AdminServices from '../pages/admin/AdminServices';
import AdminFaqs from '../pages/admin/AdminFaqs';
import MessagesInboxPage from '../pages/admin/MessagesInboxPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Dashboard Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="hero-settings" element={<AdminHeroSettings />} />

        {/* Live Portfolio Section Managers */}
        <Route path="about" element={<AdminAbout />} />
        <Route path="experience" element={<AdminExperience />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="skills" element={<AdminSkills />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="faqs" element={<AdminFaqs />} />

        {/* Visitor Messages Inbox */}
        <Route path="messages" element={<MessagesInboxPage />} />

        {/* Legacy / Unused Admin Paths Redirect Cleanly */}
        <Route path="workflow" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="certificates" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="seo" element={<Navigate to="/admin/hero-settings" replace />} />
        <Route path="translations" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>

      {/* 404 Fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
