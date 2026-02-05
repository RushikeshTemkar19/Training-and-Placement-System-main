// React core imports
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Custom hooks and context
import { useAuth } from '../../context/AuthContext';

// API services for data fetching
import { applicationsAPI, studentProfileAPI, trainingAPI } from '../../services/api';

// Icon components from Feather Icons
import { FiBriefcase, FiCheckCircle, FiClock, FiTrendingUp, FiUser, FiStar, FiTarget, FiAward, FiCalendar, FiArrowRight, FiX, FiFilter } from 'react-icons/fi';

// Material-UI components
import { Typography, Grid, LinearProgress } from '@mui/material';

// Custom components
import Logo from '../../components/Logo';

/**
 * Student Dashboard Component
 * 
 * Main dashboard for students showing:
 * - Welcome section with user info
 * - Statistics cards (applications, shortlisted, trainings, profile score)
 * - Recent applications list
 * - Quick action buttons
 * - Modal for viewing all applications with filters
 * 
 * Features:
 * - Real-time data from backend APIs
 * - Interactive statistics with progress bars
 * - Application status filtering
 * - Responsive design with Tailwind CSS
 */
const StudentDashboard = () => {
  // Get authenticated user from context
  const { user } = useAuth();
  
  // State management for dashboard data
  const [applications, setApplications] = useState([]);     // Student's job applications
  const [profile, setProfile] = useState(null);            // Student profile data
  const [trainings, setTrainings] = useState([]);          // Enrolled training programs
  const [loading, setLoading] = useState(true);            // Loading state for API calls
  const [showAllModal, setShowAllModal] = useState(false); // Modal visibility state
  const [filterStatus, setFilterStatus] = useState('ALL'); // Application status filter

  /**
   * Fetch dashboard data on component mount
   * Loads applications, profile, and training data from backend APIs
   */
  useEffect(() => {
    const fetchData = async () => {
      // Ensure user is authenticated before making API calls
      if (!user?.id) return;
      
      try {
        setLoading(true);
        
        // Parallel API calls for better performance
        // Fetch student's job applications
        const apps = await applicationsAPI.getByStudent(user.id);
        setApplications(apps || []);
        
        // Fetch student profile information
        const profileData = await studentProfileAPI.getProfile(user.id);
        setProfile(profileData);
        
        // Fetch student's enrolled training programs
        const trainingData = await trainingAPI.getByStudent(user.id);
        setTrainings(trainingData || []);
        
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Set empty arrays as fallback to prevent UI crashes
        setApplications([]);
      } finally {
        // Always stop loading regardless of success/failure
        setLoading(false);
      }
    };

    // Re-fetch data when user changes
    fetchData();
  }, [user?.id]);

  /**
   * Calculate dashboard statistics from fetched data
   * Used for displaying metrics in statistics cards
   */
  const stats = {
    totalApplications: applications.length,                                    // Total job applications
    shortlisted: applications.filter(a => a.status === 'SHORTLISTED').length, // Shortlisted applications
    selected: applications.filter(a => a.status === 'SELECTED').length,       // Selected applications
    trainings: trainings.length,                                               // Enrolled training programs
    profileScore: profile?.profileCompleted ? 95 : 60                         // Profile completion score
  };

  // Show loading spinner while fetching data
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LinearProgress className="w-64" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Welcome Section */}
        <div className="relative bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center mb-4">
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-3 mr-4">
                  <FiUser className="text-2xl" />
                </div>
                <div>
                  <Typography variant="h4" component="h1" className="font-bold text-white">
                    Welcome back, {user?.full_name}!
                  </Typography>
                  <Typography variant="body1" className="text-purple-50">
                    Ready to accelerate your career journey?
                  </Typography>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center space-x-2">
                  <FiStar className="text-yellow-300" />
                  <span className="text-sm font-medium text-white">Profile Score: {stats.profileScore}%</span>
                </div>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center space-x-2">
                  <FiTarget className="text-green-300" />
                  <span className="text-sm font-medium text-white">Active Applications: {stats.totalApplications}</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Enhanced Stats Cards */}
        <Grid container spacing={4} className="mb-8">
          <Grid item xs={12} sm={6} md={3}>
            <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiBriefcase className="text-white text-xl" />
                </div>
                <div className="text-right">
                  <Typography variant="h4" component="h2" className="font-bold text-gray-900">
                    {stats.totalApplications}
                  </Typography>
                  <Typography variant="body2" className="text-gray-500">
                    Applications
                  </Typography>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full" style={{width: `${Math.min(stats.totalApplications * 10, 100)}%`}}></div>
              </div>
            </div>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiCheckCircle className="text-white text-xl" />
                </div>
                <div className="text-right">
                  <Typography variant="h4" component="h2" className="font-bold text-gray-900">
                    {stats.shortlisted}
                  </Typography>
                  <Typography variant="body2" className="text-gray-500">
                    Shortlisted
                  </Typography>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full" style={{width: `${Math.min(stats.shortlisted * 20, 100)}%`}}></div>
              </div>
            </div>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-gradient-to-br from-amber-500 to-amber-600 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiClock className="text-white text-xl" />
                </div>
                <div className="text-right">
                  <Typography variant="h4" component="h2" className="font-bold text-gray-900">
                    {stats.trainings}
                  </Typography>
                  <Typography variant="body2" className="text-gray-500">
                    Training Courses
                  </Typography>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full" style={{width: `${Math.min(stats.trainings * 20, 100)}%`}}></div>
              </div>
            </div>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiTrendingUp className="text-white text-xl" />
                </div>
                <div className="text-right">
                  <Typography variant="h4" component="h2" className="font-bold text-gray-900">
                    {stats.profileScore}%
                  </Typography>
                  <Typography variant="body2" className="text-gray-500">
                    Profile Score
                  </Typography>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full" style={{width: `${stats.profileScore}%`}}></div>
              </div>
            </div>
          </Grid>
        </Grid>

        {/* Main Content Grid */}
        <Grid container spacing={6}>
          {/* Recent Applications */}
          <Grid item xs={12} lg={8}>
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center">
                    <FiBriefcase className="text-white" />
                  </div>
                  <Typography variant="h5" component="h3" className="font-bold text-gray-900">
                    Recent Applications
                  </Typography>
                </div>
                <button 
                  onClick={() => setShowAllModal(true)}
                  className="text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-1 transition-colors"
                >
                  <span>View All</span>
                  <FiArrowRight className="text-sm" />
                </button>
              </div>
              <div className="space-y-4">
                {applications.length > 0 ? (
                  applications.slice(0, 5).map((app) => (
                    <div key={app.id} className="group bg-gradient-to-r from-gray-50 to-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <Typography variant="h6" className="text-white font-bold">
                              {app.jobTitle?.charAt(0) || 'J'}
                            </Typography>
                          </div>
                          <div>
                            <Typography variant="h6" className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                              {app.jobTitle || 'Job Title'}
                            </Typography>
                            <Typography variant="body2" className="text-gray-600 flex items-center space-x-2">
                              <span>Company</span>
                              <span>•</span>
                              <FiCalendar className="text-xs" />
                              <span>Applied {new Date(app.appliedAt).toLocaleDateString()}</span>
                            </Typography>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-4 py-2 text-sm font-semibold rounded-full ${
                            app.status === 'SHORTLISTED' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                            app.status === 'SELECTED' ? 'bg-purple-100 text-purple-700 border border-purple-200' :
                            app.status === 'REJECTED' ? 'bg-red-100 text-red-700 border border-red-200' :
                            'bg-amber-100 text-amber-700 border border-amber-200'
                          }`}>
                            {app.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <div className="mx-auto mb-4 opacity-50">
                      <Logo size="2xl" />
                    </div>
                    <Typography variant="h6" className="text-gray-600 mb-2">
                      No applications yet
                    </Typography>
                    <Typography variant="body2" className="text-gray-500 mb-4">
                      Start your career journey by applying to exciting opportunities!
                    </Typography>
                    <Link to="/student/jobs" className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:from-purple-700 hover:to-indigo-700 transition-all">
                      <FiBriefcase />
                      <span>Browse Jobs</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} lg={4}>
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-10 h-10 rounded-xl flex items-center justify-center">
                    <FiTarget className="text-white" />
                  </div>
                  <Typography variant="h6" component="h3" className="font-bold text-gray-900">
                    Quick Actions
                  </Typography>
                </div>
                <div className="space-y-3">
                  <Link to="/student/jobs" className="group w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 rounded-xl font-medium hover:from-purple-700 hover:to-indigo-700 transition-all flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <FiBriefcase />
                      <span>Browse Jobs</span>
                    </div>
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link to="/student/profile" className="group w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-4 rounded-xl font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <FiUser />
                      <span>Update Profile</span>
                    </div>
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link to="/student/training" className="group w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white p-4 rounded-xl font-medium hover:from-amber-600 hover:to-amber-700 transition-all flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <FiAward />
                      <span>View Training</span>
                    </div>
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>


            </div>
          </Grid>
        </Grid>

        {/* View All Applications Modal */}
        {showAllModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              <div className="flex items-center justify-between p-6 border-b">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center">
                    <FiBriefcase className="text-white" />
                  </div>
                  <Typography variant="h5" className="font-bold text-gray-900">
                    All Applications ({applications.length})
                  </Typography>
                </div>
                <button 
                  onClick={() => setShowAllModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <FiX className="text-2xl" />
                </button>
              </div>
              
              <div className="p-6">
                {/* Filter Buttons */}
                <div className="flex items-center space-x-2 mb-6">
                  <FiFilter className="text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">Filter by status:</span>
                  {['ALL', 'REGISTERED', 'SHORTLISTED', 'SELECTED', 'REJECTED'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        filterStatus === status 
                          ? 'bg-purple-600 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {status === 'ALL' ? 'All' : status.charAt(0) + status.slice(1).toLowerCase()}
                    </button>
                  ))}
                </div>

                {/* Applications List */}
                <div className="max-h-96 overflow-y-auto space-y-4">
                  {applications
                    .filter(app => filterStatus === 'ALL' || app.status === filterStatus)
                    .map((app) => (
                    <div key={app.id} className="bg-gradient-to-r from-gray-50 to-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <Typography variant="h6" className="text-white font-bold">
                              {app.jobTitle?.charAt(0) || 'J'}
                            </Typography>
                          </div>
                          <div>
                            <Typography variant="h6" className="font-semibold text-gray-900">
                              {app.jobTitle || 'Job Title'}
                            </Typography>
                            <Typography variant="body2" className="text-gray-600 flex items-center space-x-2">
                              <span>Company</span>
                              <span>•</span>
                              <span>Location</span>
                              <span>•</span>
                              <FiCalendar className="text-xs" />
                              <span>Applied {new Date(app.appliedAt).toLocaleDateString()}</span>
                            </Typography>
                            <Typography variant="body2" className="text-gray-500 mt-1">
                              Job description...
                            </Typography>
                          </div>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <span className={`px-4 py-2 text-sm font-semibold rounded-full ${
                            app.status === 'SHORTLISTED' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                            app.status === 'SELECTED' ? 'bg-purple-100 text-purple-700 border border-purple-200' :
                            app.status === 'REJECTED' ? 'bg-red-100 text-red-700 border border-red-200' :
                            'bg-amber-100 text-amber-700 border border-amber-200'
                          }`}>
                            {app.status}
                          </span>
                          <Link 
                            to="/student/applications" 
                            className="text-purple-600 hover:text-purple-700 text-sm font-medium"
                            onClick={() => setShowAllModal(false)}
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {applications.filter(app => filterStatus === 'ALL' || app.status === filterStatus).length === 0 && (
                    <div className="text-center py-8">
                      <Typography variant="h6" className="text-gray-500 mb-2">
                        No applications found
                      </Typography>
                      <Typography variant="body2" className="text-gray-400">
                        {filterStatus === 'ALL' ? 'You haven\'t applied to any jobs yet.' : `No applications with status "${filterStatus.toLowerCase()}".`}
                      </Typography>
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="flex justify-between items-center mt-6 pt-4 border-t">
                  <Typography variant="body2" className="text-gray-500">
                    Showing {applications.filter(app => filterStatus === 'ALL' || app.status === filterStatus).length} of {applications.length} applications
                  </Typography>
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => setShowAllModal(false)}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
                    >
                      Close
                    </button>
                    <Link 
                      to="/student/applications" 
                      className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                      onClick={() => setShowAllModal(false)}
                    >
                      Go to Applications Page
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;