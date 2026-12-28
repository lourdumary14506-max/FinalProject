import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, requireAdmin = false, requireVendor = false }) => {
  const userEmail = localStorage.getItem('userEmail');
  const userName = localStorage.getItem('userName');
  const location = useLocation();
  const token = localStorage.getItem('authToken');

  // Basic Auth Check
  const isAuthenticated = token && userEmail && userEmail !== "null" && userName && userName !== "null";

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role Definitions
  const isAdmin = userEmail === 'admin@gmail.com' || userEmail === 'courseadder@gmail.com';
  const isTutor = /^tutor([1-9]|[1-4][0-9]|50)@gmail\.com$/.test(userEmail);
  const isVendor = /^vendor([1-9]|1[0-9]|2[0-5])@gmail\.com$/.test(userEmail);

  // 1. Admin/Tutor Logic
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/learn" replace />;
  }

  // 2. Vendor Logic
  // Prevents vendors from accessing student startup tools and vice-versa
  if (requireVendor && !isVendor) {
    return <Navigate to="/" replace />;
  }
  
  // If a vendor tries to access a student-only tool (like SkillsPaid), 
  // we redirect them back to their dashboard.
  if (!requireVendor && !requireAdmin && isVendor) {
    // Check if the current path is NOT a vendor path
    const studentPaths = ["/startup", "/skills-paid", "/poster-making", "/budget-plan"];
    if (studentPaths.some(path => location.pathname.startsWith(path))) {
        return <Navigate to="/vendor-dashboard" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;