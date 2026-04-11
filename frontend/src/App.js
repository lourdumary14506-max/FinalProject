import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout & Auth components
import Navbar from './Navbar'; 
import ProtectedRoute from './ProtectedRoute';

// Standard Pages
import HomePage from './HomePage';
import LearnPage from './LearnPage';
import StartUpPage from './StartUpPage';
import BusinessDashboard from './BusinessDashboard';
import CoursePlayer from './CoursePlayer'; 
import FreePlan from './FreePlan'; 
import Login from './Login';
import Register from './Register';
import ProPayment from './ProPayment';
import ProfilePage from './ProfilePage';
import CourseAdder from './CourseAdder';
import Tracker from './Tracker';
import Enrollment from './Enrollment';
import Support from './Support'; 

// Role-Specific Dashboards
import AdminDashboard from './AdminDashboard';
import AddVendor from './AddVendor'; 
import VendorDashboard from './VendorDashboard'; 

// Premium/Skill Specific Pages
import PaymentPage from './PaymentPage';
import SkillsPaid from './SkillsPaid'; 
import Postermaking from './Postermaking';
import Budgetplan from './Budgetplan';

function App() {
  const userEmail = localStorage.getItem('userEmail') || "";
  
  // Logic to determine roles (used for internal route protection)
  const isAdmin = userEmail === 'admin@gmail.com';
  const isTutor = /^tutor([1-9]|[1-4][0-9]|50)@gmail\.com$/.test(userEmail) || userEmail === 'courseadder@gmail.com';
  const isVendor = /^vendor([1-9]|1[0-9]|2[0-5])@gmail\.com$/.test(userEmail);

  return (
    <Router>
      <div className="App">
        <Navbar /> 
        <Routes>
          {/* --- 1. LANDING PAGE (Root) --- */}
          {/* UPDATED: HomePage now opens first for everyone */}
          <Route path="/" element={<HomePage />} />

          {/* --- 2. PUBLIC ROUTES --- */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/learn" element={<LearnPage />} /> 
          <Route path="/support" element={<Support />} />

          {/* --- 3. STUDENT PROTECTED ROUTES --- */}
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/player" element={<ProtectedRoute><CoursePlayer /></ProtectedRoute>} />
          <Route path="/tracker" element={<ProtectedRoute><Tracker /></ProtectedRoute>} />
          <Route path="/enrollments" element={<ProtectedRoute><Enrollment /></ProtectedRoute>} />
          
          <Route path="/payment/:skillName" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
          <Route path="/skills-paid/:skillName" element={<ProtectedRoute><SkillsPaid /></ProtectedRoute>} />
          <Route path="/poster-making/:skillName" element={<ProtectedRoute><Postermaking /></ProtectedRoute>} />
          <Route path="/budget-plan/:skillName" element={<ProtectedRoute><Budgetplan /></ProtectedRoute>} />

          <Route path="/startup" element={<ProtectedRoute><StartUpPage /></ProtectedRoute>} />
          <Route path="/startup/:skillName" element={<ProtectedRoute><BusinessDashboard /></ProtectedRoute>} />
          <Route path="/free-plan/:skillName" element={<ProtectedRoute><FreePlan /></ProtectedRoute>} />
          <Route path="/pro-payment" element={<ProtectedRoute><ProPayment /></ProtectedRoute>} />

          {/* --- 4. VENDOR, TUTOR & ADMIN ROUTES --- */}
          {/* Vendor specific route */}
          <Route path="/vendor-dashboard" element={
            <ProtectedRoute>
              {isVendor ? <VendorDashboard /> : <Navigate to="/" />}
            </ProtectedRoute>
          } />

          {/* Tutor/Admin specific route */}
          <Route path="/add-course" element={
            <ProtectedRoute>
              {(isTutor || isAdmin) ? <CourseAdder /> : <Navigate to="/" />}
            </ProtectedRoute>
          } />

          {/* Admin exclusive routes */}
          <Route path="/admin-dashboard" element={
            <ProtectedRoute requireAdmin={true}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/admin/add-vendor" element={
            <ProtectedRoute requireAdmin={true}>
              <AddVendor />
            </ProtectedRoute>
          } />

          {/* Fallback for undefined routes */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;