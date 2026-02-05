import React, { useState, useEffect } from 'react';
import { FiBriefcase, FiEdit, FiTrash2, FiPlus, FiMail, FiGlobe, FiMapPin, FiUsers } from 'react-icons/fi';
import Logo from '../../components/Logo';

const AdminRecruiters = () => {
  const [recruiters, setRecruiters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: 'all',
    industry: 'all'
  });

  useEffect(() => {
    // Mock data
    const mockRecruiters = [
      {
        id: 1,
        name: 'TechCorp Solutions',
        email: 'hr@techcorp.com',
        website: 'https://techcorp.com',
        address: 'Mumbai, Maharashtra',
        industry: 'Technology',
        status: 'ACTIVE',
        jobs_posted: 5,
        students_hired: 12
      },
      {
        id: 2,
        name: 'InnovateTech Ltd',
        email: 'careers@innovatetech.com',
        website: 'https://innovatetech.com',
        address: 'Pune, Maharashtra',
        industry: 'Software',
        status: 'ACTIVE',
        jobs_posted: 3,
        students_hired: 8
      },
      {
        id: 3,
        name: 'DataSystems Inc',
        email: 'recruitment@datasystems.com',
        website: 'https://datasystems.com',
        address: 'Bangalore, Karnataka',
        industry: 'Data Analytics',
        status: 'PENDING',
        jobs_posted: 1,
        students_hired: 0
      }
    ];
    
    setTimeout(() => {
      setRecruiters(mockRecruiters);
      setLoading(false);
    }, 1000);
  }, []);

  const handleDelete = (recruiterId) => {
    if (window.confirm('Are you sure you want to delete this recruiter?')) {
      setRecruiters(recruiters.filter(r => r.id !== recruiterId));
    }
  };

  const handleStatusUpdate = (recruiterId, newStatus) => {
    setRecruiters(recruiters.map(r => 
      r.id === recruiterId ? { ...r, status: newStatus } : r
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800 border-green-200';
      case 'PENDING': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'SUSPENDED': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredRecruiters = recruiters.filter(recruiter => {
    if (filters.status !== 'all' && recruiter.status !== filters.status) return false;
    if (filters.industry !== 'all' && recruiter.industry !== filters.industry) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-4">Recruiter <span className="text-yellow-300">Management</span></h1>
              <p className="text-xl text-indigo-100">Manage company partnerships and recruitment activities</p>
            </div>
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-xl font-bold hover:from-yellow-300 hover:to-orange-400 transition-all transform hover:scale-105 shadow-lg flex items-center space-x-2">
              <FiPlus />
              <span>Add Recruiter</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-indigo-600 mb-2">{recruiters.length}</div>
            <div className="text-gray-600 font-medium">Total Recruiters</div>
          </div>
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {recruiters.filter(r => r.status === 'ACTIVE').length}
            </div>
            <div className="text-gray-600 font-medium">Active</div>
          </div>
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-yellow-600 mb-2">
              {recruiters.filter(r => r.status === 'PENDING').length}
            </div>
            <div className="text-gray-600 font-medium">Pending</div>
          </div>
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {recruiters.reduce((sum, r) => sum + r.jobs_posted, 0)}
            </div>
            <div className="text-gray-600 font-medium">Total Jobs</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-green-500 to-green-600 w-10 h-10 rounded-xl flex items-center justify-center">
                <FiUsers className="text-white" />
              </div>
              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white shadow-sm"
              >
                <option value="all">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="PENDING">Pending</option>
                <option value="SUSPENDED">Suspended</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-10 h-10 rounded-xl flex items-center justify-center">
                <FiBriefcase className="text-white" />
              </div>
              <select
                value={filters.industry}
                onChange={(e) => setFilters(prev => ({ ...prev, industry: e.target.value }))}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white shadow-sm"
              >
                <option value="all">All Industries</option>
                <option value="Technology">Technology</option>
                <option value="Software">Software</option>
                <option value="Data Analytics">Data Analytics</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
            
            <div className="text-gray-600 flex items-center">
              <span className="font-medium">{filteredRecruiters.length}</span> recruiters found
            </div>
          </div>
        </div>

        {/* Recruiters Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRecruiters.map((recruiter) => (
            <div key={recruiter.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3">
                    <FiBriefcase className="text-2xl" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold bg-white bg-opacity-20 backdrop-blur-sm text-white border border-white border-opacity-30`}>
                    {recruiter.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{recruiter.name}</h3>
                <p className="text-indigo-100">{recruiter.industry}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="space-y-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiMail className="text-white text-sm" />
                    </div>
                    <span className="font-medium text-sm">{recruiter.email}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiGlobe className="text-white text-sm" />
                    </div>
                    <a href={recruiter.website} target="_blank" rel="noopener noreferrer" className="font-medium text-sm text-blue-600 hover:text-blue-800">
                      {recruiter.website}
                    </a>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiMapPin className="text-white text-sm" />
                    </div>
                    <span className="font-medium text-sm">{recruiter.address}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">{recruiter.jobs_posted}</div>
                    <div className="text-sm text-blue-700">Jobs Posted</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">{recruiter.students_hired}</div>
                    <div className="text-sm text-green-700">Students Hired</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 px-4 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all text-sm flex items-center justify-center space-x-1">
                    <FiEdit className="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                  
                  {recruiter.status === 'PENDING' && (
                    <button
                      onClick={() => handleStatusUpdate(recruiter.id, 'ACTIVE')}
                      className="bg-gradient-to-r from-green-600 to-green-700 text-white py-2 px-4 rounded-xl font-medium hover:from-green-700 hover:to-green-800 transition-all text-sm"
                    >
                      Approve
                    </button>
                  )}
                  
                  <button 
                    onClick={() => handleDelete(recruiter.id)}
                    className="bg-gradient-to-r from-red-600 to-red-700 text-white py-2 px-4 rounded-xl font-medium hover:from-red-700 hover:to-red-800 transition-all text-sm"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRecruiters.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <div className="mx-auto mb-6 opacity-50">
                <Logo size="2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Recruiters Found</h3>
              <p className="text-gray-600 mb-6">No recruiters match your current filter criteria.</p>
              <button 
                onClick={() => setFilters({ status: 'all', industry: 'all' })}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminRecruiters;