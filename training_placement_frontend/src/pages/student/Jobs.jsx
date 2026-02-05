import React, { useState, useEffect } from 'react';
import { jobsAPI, applicationsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { showToast } from '../../utils/toast';
import { FiMapPin, FiDollarSign, FiCalendar, FiUsers, FiCheck } from 'react-icons/fi';
import Logo from '../../components/Logo';

const StudentJobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [appliedJobs, setAppliedJobs] = useState(new Set());
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;
      
      try {
        setLoading(true);
        
        // Fetch jobs and applications
        const [jobsData, applicationsData] = await Promise.all([
          jobsAPI.getAll(),
          applicationsAPI.getByStudent(user.id)
        ]);
        
        setJobs(jobsData || []);
        
        // Create set of applied job IDs
        const appliedJobIds = new Set(
          (applicationsData || []).map(app => app.jobId)
        );
        setAppliedJobs(appliedJobIds);
        
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user?.id]);

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setShowConfirmModal(true);
  };

  const handleConfirmApply = async () => {
    if (!selectedJob || !user?.id) return;
    
    try {
      await applicationsAPI.create(user.id, selectedJob.id);
      
      // Update applied jobs set
      setAppliedJobs(prev => new Set([...prev, selectedJob.id]));
      
      showToast.success(`Successfully applied for ${selectedJob.title}!`);
      
      // Close modal
      setShowConfirmModal(false);
      setSelectedJob(null);
      
    } catch (error) {
      console.error('Error submitting application:', error);
      showToast.error('Failed to submit application. Please try again.');
    }
  };

  const handleCancelApply = () => {
    setShowConfirmModal(false);
    setSelectedJob(null);
  };

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    return job.location.toLowerCase().includes(filter.toLowerCase());
  });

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
            <h1 className="text-4xl font-bold mb-4">Discover Your <span className="text-yellow-300">Dream Job</span></h1>
            <p className="text-xl text-purple-100">Explore opportunities from top companies and kickstart your career journey</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center">
                <FiMapPin className="text-white" />
              </div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-6 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white shadow-sm"
              >
                <option value="all">All Locations</option>
                <option value="pune">Pune</option>
                <option value="mumbai">Mumbai</option>
                <option value="bangalore">Bangalore</option>
              </select>
            </div>
            <div className="text-gray-600">
              <span className="font-medium">{filteredJobs.length}</span> jobs found
            </div>
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
            <div key={job.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="relative">
                <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3">
                      <span className="text-2xl font-bold">{job.companyName?.charAt(0) || 'C'}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm opacity-80">Deadline</div>
                      <div className="font-medium">{new Date(job.deadline).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                  <p className="text-purple-100 font-medium">{job.companyName || 'Company'}</p>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiMapPin className="text-white text-sm" />
                    </div>
                    <span className="font-medium">{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-amber-500 to-amber-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiDollarSign className="text-white text-sm" />
                    </div>
                    <span className="font-medium">{job.salary}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">{job.description}</p>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.skillsRequired ? (
                      job.skillsRequired.split(',').slice(0, 4).map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-700 text-xs font-medium rounded-full border border-purple-200">
                          {skill.trim()}
                        </span>
                      ))
                    ) : (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        No skills specified
                      </span>
                    )}
                    {job.skillsRequired && job.skillsRequired.split(',').length > 4 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        +{job.skillsRequired.split(',').length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {appliedJobs.has(job.id) ? (
                  <button
                    disabled
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-6 rounded-xl font-medium cursor-not-allowed opacity-90 flex items-center justify-center space-x-2"
                  >
                    <FiCheck className="text-lg" />
                    <span>Applied</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleApplyClick(job)}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-medium hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-lg"
                  >
                    Apply Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <div className="mx-auto mb-6 opacity-50">
                <Logo size="2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Jobs Found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your filters or check back later for new opportunities.</p>
              <button 
                onClick={() => {
                  setFilter('all');
                  showToast.info('Filters cleared. Showing all jobs.');
                }}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:from-purple-700 hover:to-indigo-700 transition-all"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}

        {/* Confirmation Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="text-center">
                <div className="bg-gradient-to-br from-purple-500 to-indigo-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">
                    {selectedJob?.companyName?.charAt(0) || 'C'}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Apply for {selectedJob?.title}?
                </h3>
                <p className="text-gray-600 mb-2">
                  at <span className="font-semibold text-purple-600">{selectedJob?.companyName || 'Company'}</span>
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Are you sure you want to submit your application for this position?
                </p>
                
                <div className="flex space-x-3">
                  <button
                    onClick={handleCancelApply}
                    className="flex-1 px-4 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors border border-gray-300 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmApply}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-3 rounded-xl font-medium hover:from-purple-700 hover:to-indigo-700 transition-all"
                  >
                    Yes, Apply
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

export default StudentJobs;