import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Landing from './pages/Landing';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';

import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import StudentJobs from './pages/student/Jobs';
import StudentApplications from './pages/student/Applications';
import StudentTraining from './pages/student/Training';

import RecruiterDashboard from './pages/recruiter/Dashboard';
import RecruiterJobs from './pages/recruiter/Jobs';
import RecruiterApplications from './pages/recruiter/Applications';
import RecruiterProfile from './pages/recruiter/Profile';

import AdminDashboard from './pages/admin/Dashboard';
import AdminStudents from './pages/admin/Students';
import AdminCompanies from './pages/admin/Companies';
import AdminJobs from './pages/admin/Jobs';
import AdminTraining from './pages/admin/Training';
import AdminInquiries from './pages/admin/Inquiries';
import AdminActivities from './pages/admin/Activities';

import RequireAuth from "./Routes/RequireAuth";
import RequireRole from "./Routes/RequireRole";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>

              {/* public routes */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<Contact />} />

              {/* student */}
              <Route
                path="/student/dashboard"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['STUDENT']}>
                      <StudentDashboard />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/student/profile"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['STUDENT']}>
                      <StudentProfile />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/student/jobs"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['STUDENT']}>
                      <StudentJobs />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/student/applications"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['STUDENT']}>
                      <StudentApplications />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/student/training"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['STUDENT']}>
                      <StudentTraining />
                    </RequireRole>
                  </RequireAuth>
                }
              />

              {/* recruiter */}
              <Route
                path="/recruiter/dashboard"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['RECRUITER']}>
                      <RecruiterDashboard />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/recruiter/jobs"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['RECRUITER']}>
                      <RecruiterJobs />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/recruiter/applications"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['RECRUITER']}>
                      <RecruiterApplications />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/recruiter/profile"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['RECRUITER']}>
                      <RecruiterProfile />
                    </RequireRole>
                  </RequireAuth>
                }
              />

              {/* admin */}
              <Route
                path="/admin/dashboard"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['ADMIN']}>
                      <AdminDashboard />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/admin/students"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['ADMIN']}>
                      <AdminStudents />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/admin/companies"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['ADMIN']}>
                      <AdminCompanies />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/admin/jobs"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['ADMIN']}>
                      <AdminJobs />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/admin/training"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['ADMIN']}>
                      <AdminTraining />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/admin/inquiries"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['ADMIN']}>
                      <AdminInquiries />
                    </RequireRole>
                  </RequireAuth>
                }
              />
              <Route
                path="/admin/activities"
                element={
                  <RequireAuth>
                    <RequireRole allowedRoles={['ADMIN']}>
                      <AdminActivities />
                    </RequireRole>
                  </RequireAuth>
                }
              />

              {/* not found */}
              <Route path="*" element={<div className="p-8"><h1>404 - Page Not Found</h1></div>} />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster />
      </Router>
    </AuthProvider>
  );
}

export default App;
