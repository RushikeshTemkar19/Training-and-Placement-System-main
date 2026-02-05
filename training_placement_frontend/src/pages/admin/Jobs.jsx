import React, { useState, useEffect } from 'react';
import { FiBriefcase, FiEdit, FiTrash2, FiPlay, FiPause } from 'react-icons/fi';
import { adminAPI } from '../../services/api';
import { showToast } from '../../utils/toast';

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const data = await adminAPI.getAllJobs();
      setJobs(data || []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (jobId, status) => {
    try {
      await adminAPI.updateJobStatus(jobId, status);
      fetchJobs();
      setShowModal(false);
      showToast.success(`Job ${status.toLowerCase()} successfully!`);
    } catch (error) {
      console.error('Error updating job status:', error);
      showToast.error('Failed to update job status. Please try again.');
    }
  };

  const handleDeleteJob = async () => {
    try {
      await adminAPI.deleteJob(selectedJob.id);
      fetchJobs();
      setShowModal(false);
      showToast.success('Job deleted successfully!');
    } catch (error) {
      console.error('Error deleting job:', error);
      showToast.error('Failed to delete job. Please try again.');
    }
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
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Job Management</h1>
          <p className="text-xl">Monitor and manage all job postings across the platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">{jobs.length}</h3>
            <p className="text-gray-600">Total Jobs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-green-600">
              {jobs.filter(j => j.status === 'CLOSED').length}
            </h3>
            <p className="text-gray-600">Closed Jobs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-blue-600">
              {jobs.filter(j => j.status === 'OPEN').length}
            </h3>
            <p className="text-gray-600">Open Jobs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-orange-600">85%</h3>
            <p className="text-gray-600">Success Rate</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Jobs List</h2>
          </div>
          {jobs.map((job) => (
            <div key={job.id} className="p-6 border-b hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{job.title}</h3>
                  <p className="text-purple-600">{job.companyName}</p>
                  <p className="text-gray-600">{job.salary} • {job.location}</p>
                  <p className="text-gray-600">Deadline: {new Date(job.deadline).toLocaleDateString()}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  job.status === 'OPEN' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {job.status}
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <button 
                  onClick={() => {setSelectedJob(job); setModalType('view'); setShowModal(true);}}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Details
                </button>

                {job.status === 'CLOSED' ? (
                  <button 
                    onClick={() => {setSelectedJob(job); setModalType('reopen'); setShowModal(true);}}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Reopen
                  </button>
                ) : (
                  <button 
                    onClick={() => {setSelectedJob(job); setModalType('close'); setShowModal(true);}}
                    className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
                  >
                    Close Job
                  </button>
                )}
                <button 
                  onClick={() => {setSelectedJob(job); setModalType('delete'); setShowModal(true);}}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  modalType === 'view' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :

                  modalType === 'reopen' ? 'bg-gradient-to-br from-green-500 to-green-600' :
                  modalType === 'close' ? 'bg-gradient-to-br from-orange-500 to-orange-600' :
                  'bg-gradient-to-br from-red-500 to-red-600'
                }`}>
                  {modalType === 'view' ? <FiBriefcase className="text-white text-2xl" /> :

                   modalType === 'reopen' ? <FiPlay className="text-white text-2xl" /> :
                   modalType === 'close' ? <FiPause className="text-white text-2xl" /> :
                   <FiTrash2 className="text-white text-2xl" />}
                </div>
                
                {modalType === 'view' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Job Details</h3>
                    <div className="text-left space-y-2 mb-6">
                      <p><strong>Title:</strong> {selectedJob?.title}</p>
                      <p><strong>Company:</strong> {selectedJob?.company}</p>
                      <p><strong>Salary:</strong> {selectedJob?.salary}</p>
                      <p><strong>Applications:</strong> {selectedJob?.applications}</p>
                      <p><strong>Status:</strong> {selectedJob?.status}</p>
                    </div>
                  </>
                )}
                

                
                {modalType === 'reopen' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Reopen Job?</h3>
                    <p className="text-gray-600 mb-6">Reopen <strong>{selectedJob?.title}</strong> for new applications?</p>
                  </>
                )}
                
                {modalType === 'close' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Close Job?</h3>
                    <p className="text-gray-600 mb-6">Close <strong>{selectedJob?.title}</strong> to stop accepting applications?</p>
                  </>
                )}
                
                {modalType === 'delete' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Job?</h3>
                    <p className="text-gray-600 mb-6">Delete <strong>{selectedJob?.title}</strong>? This cannot be undone.</p>
                  </>
                )}
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors border border-gray-300 rounded-xl hover:bg-gray-50"
                  >
                    {modalType === 'view' ? 'Close' : 'Cancel'}
                  </button>
                  {modalType !== 'view' && (
                    <button
onClick={() => {
                        if (modalType === 'reopen') {
                          handleStatusUpdate(selectedJob.id, 'OPEN');
                        } else if (modalType === 'close') {
                          handleStatusUpdate(selectedJob.id, 'CLOSED');
                        } else if (modalType === 'delete') {
                          handleDeleteJob();
                        }
                        setShowModal(false);
                      }}
className={`flex-1 text-white px-4 py-3 rounded-xl font-medium transition-all ${
                        modalType === 'reopen' ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800' :
                        modalType === 'close' ? 'bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800' :
                        'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800'
                      }`}
                    >
{modalType === 'reopen' ? 'Reopen' : modalType === 'close' ? 'Close' : 'Delete'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminJobs;