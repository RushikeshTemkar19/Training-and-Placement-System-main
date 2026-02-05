// React core imports
import React, { useState, useEffect } from 'react';

// Custom hooks and context
import { useAuth } from '../../context/AuthContext';

// API services
import { applicationsAPI } from '../../services/api';

// Icon components (removed unused FiEye)
import { FiTrash2, FiCalendar, FiMapPin } from 'react-icons/fi';

// Custom components
import Logo from '../../components/Logo';

/**
 * Student Applications Component
 * 
 * Displays and manages student's job applications with features:
 * - View all applications with status tracking
 * - Filter applications by status
 * - Withdraw applications (only REGISTERED status)
 * - Statistics dashboard showing application metrics
 * - Responsive design with modern UI
 * 
 * Application Status Flow:
 * REGISTERED → SHORTLISTED → SELECTED/REJECTED
 */
const StudentApplications = () => {
  // Get authenticated user from context
  const { user } = useAuth();
  
  // State management for applications data and UI
  const [applications, setApplications] = useState([]);         // List of student applications
  const [loading, setLoading] = useState(true);                // Loading state for API calls
  const [filter, setFilter] = useState('all');                 // Status filter for applications
  const [showWithdrawModal, setShowWithdrawModal] = useState(false); // Modal visibility
  const [selectedApplication, setSelectedApplication] = useState(null); // Selected app for withdrawal

  /**
   * Fetch student applications on component mount
   * Loads all applications for the authenticated student
   */
  useEffect(() => {
    const fetchApplications = async () => {
      // Ensure user is authenticated before API call
      if (!user?.id) return;
      
      try {
        setLoading(true);
        // Fetch applications from backend API
        const apps = await applicationsAPI.getByStudent(user.id);
        setApplications(apps || []); // Fallback to empty array
      } catch (error) {
        console.error('Error fetching applications:', error);
        setApplications([]); // Set empty array on error
      } finally {
        setLoading(false); // Always stop loading
      }
    };

    // Re-fetch when user changes
    fetchApplications();
  }, [user?.id]);

  /**
   * Handle withdraw button click
   * Opens confirmation modal for application withdrawal
   */
  const handleWithdrawClick = (application) => {
    setSelectedApplication(application);
    setShowWithdrawModal(true);
  };

  /**
   * Confirm application withdrawal
   * Removes application from local storage and updates UI
   * 
   * Note: This is using localStorage as fallback.
   * In production, this should call applicationsAPI.delete(id)
   */
  const handleConfirmWithdraw = () => {
    if (!selectedApplication) return;
    
    try {
      // TODO: Replace with API call - applicationsAPI.delete(selectedApplication.id)
      const storedApps = localStorage.getItem('applications');
      if (storedApps) {
        const parsedApps = JSON.parse(storedApps);
        const updatedApps = parsedApps.filter(app => app.id !== selectedApplication.id);
        localStorage.setItem('applications', JSON.stringify(updatedApps));
        setApplications(updatedApps);
      }
      // Close modal and reset selection
      setShowWithdrawModal(false);
      setSelectedApplication(null);
    } catch (error) {
      console.error('Error withdrawing application:', error);
    }
  };

  /**
   * Cancel application withdrawal
   * Closes modal without making changes
   */
  const handleCancelWithdraw = () => {
    setShowWithdrawModal(false);
    setSelectedApplication(null);
  };

  /**
   * Get Tailwind CSS classes for application status badges
   * Returns appropriate background and text colors for each status
   */
  const getStatusColor = (status) => {
    switch (status) {
      case 'SELECTED': return 'bg-green-100 text-green-800';      // Green for selected
      case 'SHORTLISTED': return 'bg-blue-100 text-blue-800';     // Blue for shortlisted
      case 'INTERVIEWING': return 'bg-yellow-100 text-yellow-800'; // Yellow for interviewing
      case 'REJECTED': return 'bg-red-100 text-red-800';          // Red for rejected
      default: return 'bg-gray-100 text-gray-800';                // Gray for default/registered
    }
  };

  /**
   * Filter applications based on selected status
   * Returns all applications if filter is 'all', otherwise filters by status
   */
  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  // Show loading spinner while fetching applications
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-4">My <span className="text-yellow-300">Applications</span></h1>
            <p className="text-xl text-purple-100">Track your job application status and progress</p>
          </div>
        </div>

        {/* Enhanced Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-purple-600 mb-2">{applications.length}</div>
            <div className="text-gray-600 font-medium">Total Applications</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full" style={{width: '100%'}}></div>
            </div>
          </div>
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {applications.filter(a => a.status === 'SHORTLISTED').length}
            </div>
            <div className="text-gray-600 font-medium">Shortlisted</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full" style={{width: `${applications.length ? (applications.filter(a => a.status === 'SHORTLISTED').length / applications.length) * 100 : 0}%`}}></div>
            </div>
          </div>
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-yellow-600 mb-2">
              {applications.filter(a => a.status === 'INTERVIEWING').length}
            </div>
            <div className="text-gray-600 font-medium">Interviewing</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-2 rounded-full" style={{width: `${applications.length ? (applications.filter(a => a.status === 'INTERVIEWING').length / applications.length) * 100 : 0}%`}}></div>
            </div>
          </div>
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {applications.filter(a => a.status === 'SELECTED').length}
            </div>
            <div className="text-gray-600 font-medium">Selected</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" style={{width: `${applications.length ? (applications.filter(a => a.status === 'SELECTED').length / applications.length) * 100 : 0}%`}}></div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Applications</option>
            <option value="REGISTERED">Registered</option>
            <option value="SHORTLISTED">Shortlisted</option>
            <option value="INTERVIEWING">Interviewing</option>
            <option value="SELECTED">Selected</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>

        {/* Applications List */}
        <div className="space-y-6">
          {filteredApplications.length > 0 ? (
            filteredApplications.map((application) => (
              <div key={application.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                        <span className="text-white text-xl font-bold">
                          {application.job?.company?.name?.charAt(0) || 'C'}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                          {application.jobTitle || 'Job Title'}
                        </h3>
                        <p className="text-purple-600 font-semibold text-lg">
                          {application.job?.company?.name || application.companyName || 'Company Name'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(application.status)}`}>
                        {application.status}
                      </span>
                      {application.status === 'REGISTERED' && (
                        <button
                          onClick={() => handleWithdrawClick(application)}
                          className="p-3 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-2">
                      <FiMapPin className="text-purple-500" />
                      <span>{application.job?.location || application.location || 'Location'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FiCalendar className="text-purple-500" />
                      <span>Applied: {new Date(application.appliedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed">
                    Job description and details...
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <div className="mx-auto mb-6 opacity-50">
                <Logo size="2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Applications Found</h3>
              <p className="text-gray-600 mb-6">You haven't applied to any jobs yet. Start your career journey today!</p>
              <a href="/student/jobs" className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-medium hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-lg">
                Browse Jobs
              </a>
            </div>
          )}
        </div>

        {/* Withdraw Confirmation Modal */}
        {showWithdrawModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="text-center">
                <div className="bg-gradient-to-br from-red-500 to-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiTrash2 className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Withdraw Application?
                </h3>
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">{selectedApplication?.job?.title}</span>
                </p>
                <p className="text-gray-600 mb-2">
                  at <span className="font-semibold text-red-600">{selectedApplication?.job?.company?.name}</span>
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  This action cannot be undone. You'll need to apply again if you change your mind.
                </p>
                
                <div className="flex space-x-3">
                  <button
                    onClick={handleCancelWithdraw}
                    className="flex-1 px-4 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors border border-gray-300 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmWithdraw}
                    className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-3 rounded-xl font-medium hover:from-red-700 hover:to-red-800 transition-all"
                  >
                    Yes, Withdraw
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentApplications;