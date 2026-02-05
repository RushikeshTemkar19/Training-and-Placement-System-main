import React, { useState, useEffect } from 'react';
import { FiBarChart3, FiTrendingUp, FiUsers, FiCalendar, FiDollarSign } from 'react-icons/fi';

const RecruiterAnalytics = () => {
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mockAnalytics = {
      totalJobs: 12,
      totalApplications: 156,
      shortlistedCandidates: 34,
      hiredCandidates: 8,
      averageTimeToHire: 15,
      topSkills: ['React', 'Node.js', 'Python', 'Java', 'AWS'],
      monthlyHires: [2, 3, 1, 4, 2, 8, 5],
      applicationTrends: [20, 25, 30, 28, 35, 40, 45]
    };
    
    setTimeout(() => {
      setAnalytics(mockAnalytics);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-4">Recruitment <span className="text-yellow-300">Analytics</span></h1>
            <p className="text-xl text-emerald-100">Track your hiring performance and insights</p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <FiBarChart3 className="text-white text-xl" />
              </div>
            </div>
            <div className="text-3xl font-bold text-blue-600 mb-2">{analytics.totalJobs}</div>
            <div className="text-gray-600 font-medium">Active Jobs</div>
          </div>

          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-green-500 to-green-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <FiUsers className="text-white text-xl" />
              </div>
            </div>
            <div className="text-3xl font-bold text-green-600 mb-2">{analytics.totalApplications}</div>
            <div className="text-gray-600 font-medium">Applications</div>
          </div>

          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <FiTrendingUp className="text-white text-xl" />
              </div>
            </div>
            <div className="text-3xl font-bold text-yellow-600 mb-2">{analytics.shortlistedCandidates}</div>
            <div className="text-gray-600 font-medium">Shortlisted</div>
          </div>

          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <FiUsers className="text-white text-xl" />
              </div>
            </div>
            <div className="text-3xl font-bold text-purple-600 mb-2">{analytics.hiredCandidates}</div>
            <div className="text-gray-600 font-medium">Hired</div>
          </div>

          <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <FiCalendar className="text-white text-xl" />
              </div>
            </div>
            <div className="text-3xl font-bold text-orange-600 mb-2">{analytics.averageTimeToHire}</div>
            <div className="text-gray-600 font-medium">Avg Days to Hire</div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Hiring Trends */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Monthly Hiring Trends</h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {analytics.monthlyHires.map((hires, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg transition-all duration-500 hover:from-emerald-600 hover:to-emerald-500"
                    style={{ height: `${(hires / Math.max(...analytics.monthlyHires)) * 200}px` }}
                  ></div>
                  <div className="text-sm text-gray-600 mt-2">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'][index]}</div>
                  <div className="text-xs font-bold text-emerald-600">{hires}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Application Trends */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Application Trends</h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {analytics.applicationTrends.map((apps, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-500 hover:from-blue-600 hover:to-blue-500"
                    style={{ height: `${(apps / Math.max(...analytics.applicationTrends)) * 200}px` }}
                  ></div>
                  <div className="text-sm text-gray-600 mt-2">Week {index + 1}</div>
                  <div className="text-xs font-bold text-blue-600">{apps}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Skills & Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Skills */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Most Requested Skills</h3>
            <div className="space-y-4">
              {analytics.topSkills.map((skill, index) => (
                <div key={skill} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="font-medium text-gray-900">{skill}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${100 - (index * 15)}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 font-medium">{100 - (index * 15)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Performance Summary</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                <div>
                  <div className="text-lg font-bold text-green-800">Conversion Rate</div>
                  <div className="text-sm text-green-600">Applications to Hires</div>
                </div>
                <div className="text-3xl font-bold text-green-600">
                  {Math.round((analytics.hiredCandidates / analytics.totalApplications) * 100)}%
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                <div>
                  <div className="text-lg font-bold text-blue-800">Response Rate</div>
                  <div className="text-sm text-blue-600">Candidate Engagement</div>
                </div>
                <div className="text-3xl font-bold text-blue-600">78%</div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl">
                <div>
                  <div className="text-lg font-bold text-purple-800">Quality Score</div>
                  <div className="text-sm text-purple-600">Candidate Match Rate</div>
                </div>
                <div className="text-3xl font-bold text-purple-600">8.5/10</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterAnalytics;