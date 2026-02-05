import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBriefcase, FiUsers, FiSettings, FiTrendingUp, FiCalendar, FiEye } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { applicationsAPI, jobsAPI } from '../../services/api';

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    shortlisted: 0,
    selected: 0
  });
  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user?.id) return;
      
      try {
        setLoading(true);
        
        // Fetch applications
        const applications = await applicationsAPI.getByRecruiter(user.id);
        setRecentApplications(applications.slice(0, 5)); // Show only recent 5
        
        // Calculate stats
        const totalApplications = applications.length;
        const shortlisted = applications.filter(app => app.status === 'SHORTLISTED').length;
        const selected = applications.filter(app => app.status === 'SELECTED').length;
        
        // Fetch jobs count
        const jobs = await jobsAPI.getAll();
        const userJobs = jobs.filter(job => job.postedBy === user.id);
        
        setStats({
          totalJobs: userJobs.length,
          totalApplications,
          shortlisted,
          selected
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?.id]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative bg-gradient-to-r from-purple-600 to-purple-800 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-2">Welcome back, <span className="text-yellow-300">{user?.name || 'Recruiter'}!</span></h1>
            <p className="text-xl text-purple-100 mb-6">Ready to find the best talent for your company?</p>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold">Active Jobs: {loading ? '...' : stats.totalJobs}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">Applications: {loading ? '...' : stats.totalApplications}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <FiBriefcase className="text-purple-600 text-2xl" />
             
            </div>
            <div className="text-3xl font-bold text-purple-600 mb-2">{loading ? '...' : stats.totalJobs}</div>
            <div className="text-gray-600 font-medium">Active Jobs</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <FiUsers className="text-blue-600 text-2xl" />
              
            </div>
            <div className="text-3xl font-bold text-blue-600 mb-2">{loading ? '...' : stats.totalApplications}</div>
            <div className="text-gray-600 font-medium">Applications</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <FiTrendingUp className="text-green-600 text-2xl" />
             
            </div>
            <div className="text-3xl font-bold text-green-600 mb-2">{loading ? '...' : stats.shortlisted}</div>
            <div className="text-gray-600 font-medium">Shortlisted</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <FiCalendar className="text-orange-600 text-2xl" />
          
            </div>
            <div className="text-3xl font-bold text-orange-600 mb-2">{loading ? '...' : stats.selected}</div>
            <div className="text-gray-600 font-medium">Selected</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Applications</h2>
              <Link to="/recruiter/applications" className="text-purple-600 hover:text-purple-800 font-medium">View All</Link>
            </div>
            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-8 text-gray-500">Loading applications...</div>
              ) : recentApplications.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No applications yet</div>
              ) : (
                recentApplications.map((app) => (
                  <div key={app.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                      {app.studentName?.charAt(0) || 'S'}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{app.jobTitle}</h3>
                      <p className="text-sm text-gray-600">{app.studentName} • {new Date(app.appliedAt).toLocaleDateString()}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      app.status === 'SHORTLISTED' ? 'bg-blue-100 text-blue-800' :
                      app.status === 'SELECTED' ? 'bg-green-100 text-green-800' :
                      app.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="space-y-4">
              <Link to="/recruiter/jobs" className="flex items-center space-x-4 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors group">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center group-hover:bg-purple-700 transition-colors">
                  <FiBriefcase className="text-white text-xl" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Post New Job</h3>
                  <p className="text-sm text-gray-600">Create and publish job openings</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-purple-600">{stats.totalJobs}</div>
                  <div className="text-xs text-gray-500">Active</div>
                </div>
              </Link>
              <Link to="/recruiter/applications" className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                  <FiUsers className="text-white text-xl" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Review Applications</h3>
                  <p className="text-sm text-gray-600">Manage candidate applications</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-blue-600">{stats.totalApplications}</div>
                  <div className="text-xs text-gray-500">Total</div>
                </div>
              </Link>
              <Link to="/recruiter/profile" className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors group">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center group-hover:bg-green-700 transition-colors">
                  <FiSettings className="text-white text-xl" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Update Profile</h3>
                  <p className="text-sm text-gray-600">Manage company information</p>
                </div>
                <div className="text-right">
                  <FiEye className="text-green-600 text-xl" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;