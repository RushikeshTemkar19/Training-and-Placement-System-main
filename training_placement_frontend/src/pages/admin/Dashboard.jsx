import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiBriefcase, FiMail, FiHome } from 'react-icons/fi';
import { adminAPI } from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalRecruiters: 0,
    totalJobs: 0,
    totalApplications: 0,
    studentsHired: 0
  });
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [statsData, activitiesData] = await Promise.all([
          adminAPI.getDashboardStats(),
          adminAPI.getRecentActivities()
        ]);
        setStats(statsData);
        setActivities(activitiesData || []);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getActivityIcon = (entityType) => {
    switch(entityType) {
      case 'USER': return 'U';
      case 'TRAINING': return 'T';
      case 'JOB': return 'J';
      case 'COMPANY': return 'C';
      default: return 'A';
    }
  };

  const getActivityColor = (entityType) => {
    switch(entityType) {
      case 'USER': return 'bg-blue-600';
      case 'TRAINING': return 'bg-green-600';
      case 'JOB': return 'bg-purple-600';
      case 'COMPANY': return 'bg-orange-600';
      default: return 'bg-gray-600';
    }
  };

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-gradient-to-r from-purple-600 to-purple-800 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-2">Welcome back, <span className="text-yellow-300">Admin!</span></h1>
            <p className="text-xl text-purple-100">Ready to manage the placement system efficiently?</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-purple-600 mb-2">{stats.totalStudents}</div>
            <div className="text-gray-600 font-medium">Total Students</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-purple-500 mb-2">{stats.totalRecruiters}</div>
            <div className="text-gray-600 font-medium">Recruiters</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-purple-400 mb-2">{stats.totalJobs}</div>
            <div className="text-gray-600 font-medium">Total Jobs</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-green-600 mb-2">{stats.studentsHired}</div>
            <div className="text-gray-600 font-medium">Students Hired</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl font-bold text-purple-300 mb-2">{stats.totalApplications}</div>
            <div className="text-gray-600 font-medium">Applications</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Activities</h2>
              <Link to="/admin/activities" className="text-purple-600 hover:text-purple-800 font-medium">View All</Link>
            </div>
            <div className="space-y-4">
              {activities.length > 0 ? (
                activities.slice(0, 5).map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${getActivityColor(activity.entityType)}`}>
                      {getActivityIcon(activity.entityType)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{activity.action}</h3>
                      <p className="text-sm text-gray-600">{activity.userName || 'System'} • {formatTimeAgo(activity.createdAt)}</p>
                      {activity.details && (
                        <p className="text-xs text-gray-500 mt-1">{activity.details}</p>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No recent activities
                </div>
              )}
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="space-y-4">
              <Link to="/admin/students" className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                  <FiUsers className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Manage Students</h3>
                  <p className="text-sm text-gray-600">View and manage student records</p>
                </div>
              </Link>
              <Link to="/admin/companies" className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors group">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center group-hover:bg-green-700 transition-colors">
                  <FiHome className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Manage Companies</h3>
                  <p className="text-sm text-gray-600">Oversee company registrations</p>
                </div>
              </Link>
              <Link to="/admin/jobs" className="flex items-center space-x-4 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors group">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center group-hover:bg-purple-700 transition-colors">
                  <FiBriefcase className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Manage Jobs</h3>
                  <p className="text-sm text-gray-600">Approve and monitor job postings</p>
                </div>
              </Link>
              <Link to="/admin/inquiries" className="flex items-center space-x-4 p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors group">
                <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:bg-indigo-700 transition-colors">
                  <FiMail className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Contact Inquiries</h3>
                  <p className="text-sm text-gray-600">Manage contact form submissions</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;