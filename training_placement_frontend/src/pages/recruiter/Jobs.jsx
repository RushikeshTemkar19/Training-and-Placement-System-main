import React, { useState, useEffect } from 'react';
import { FiTrash2, FiCheck, FiPlus, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { jobsAPI, recruiterProfileAPI } from '../../services/api';
import { Alert, Snackbar } from '@mui/material';

const RecruiterJobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasProfile, setHasProfile] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);
  
  const [editingJob, setEditingJob] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [newJob, setNewJob] = useState({title: '', description: '', location: '', salary: '', skillsRequired: '', deadline: ''});
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    if (user?.id) {
      checkProfile();
      fetchJobs();
    }
  }, [user]);

  const checkProfile = async () => {
    try {
      setProfileLoading(true);
      const profileExists = await recruiterProfileAPI.hasProfile(user.id);
      setHasProfile(profileExists);
    } catch (error) {
      console.error('Error checking profile:', error);
      setHasProfile(false);
    } finally {
      setProfileLoading(false);
    }
  };

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await jobsAPI.getAll();
      const recruiterJobs = response.filter(job => job.postedBy === user?.id);
      setJobs(recruiterJobs);
    } catch (error) {
      showNotification('Failed to fetch jobs', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
  };

  const handleEdit = (job) => {
    setEditingJob({
      id: job.id,
      title: job.title,
      description: job.description,
      location: job.location,
      salary: job.salary,
      skillsRequired: job.skillsRequired,
      deadline: job.deadline
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = async () => {
    try {
      const updatedJob = await jobsAPI.update(editingJob.id, {
        title: editingJob.title,
        description: editingJob.description,
        location: editingJob.location,
        salary: editingJob.salary,
        skillsRequired: editingJob.skillsRequired,
        deadline: editingJob.deadline
      });
      setJobs(jobs.map(job => job.id === editingJob.id ? updatedJob : job));
      setEditingJob(null);
      setShowEditModal(false);
      showNotification('Job updated successfully');
    } catch (error) {
      showNotification('Failed to update job', 'error');
    }
  };

  const handleDeleteClick = (job) => {
    setSelectedJob(job);
    setModalType('delete');
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await jobsAPI.delete(selectedJob.id);
      setJobs(jobs.filter(job => job.id !== selectedJob.id));
      setShowModal(false);
      setSelectedJob(null);
      showNotification('Job deleted successfully');
    } catch (error) {
      showNotification('Failed to delete job', 'error');
    }
  };

  const handlePostJobClick = () => {
    if (!hasProfile) {
      showNotification('Please complete your profile before posting jobs', 'error');
      return;
    }
    if(newJob.title && newJob.description) {
      setModalType('post');
      setShowModal(true);
    }
  };

  const handleConfirmPost = async () => {
    try {
      const jobData = {
        postedBy: user.id,
        title: newJob.title,
        description: newJob.description,
        location: newJob.location,
        salary: newJob.salary,
        skillsRequired: newJob.skillsRequired,
        deadline: newJob.deadline || null
      };
      // log the payload so we can debug what's being sent
      console.debug('Posting job to backend:', jobData);
      const createdJob = await jobsAPI.create(jobData);
      setJobs([...jobs, createdJob]);
      setNewJob({title: '', description: '', location: '', salary: '', skillsRequired: '', deadline: ''});
      setShowModal(false);
      showNotification('Job posted successfully');
    } catch (error) {
      // Try to extract server-provided message, otherwise show generic error
      const serverMessage = error?.response?.data?.message || error?.response?.data?.error || error?.message || 'Failed to post job';
      console.error('Job create error:', error, serverMessage);
      showNotification(serverMessage, 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-purple-600 rounded-3xl p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Manage Jobs</h1>
          <p className="text-xl">Post and manage your job openings</p>
        </div>

        {!profileLoading && !hasProfile && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-8">
            <div className="flex items-center">
              <FiUser className="text-yellow-600 text-2xl mr-3" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800">Complete Your Profile</h3>
                <p className="text-yellow-700">Please complete your company profile before posting jobs.</p>
                <a href="/recruiter/profile" className="text-yellow-800 underline font-medium">Go to Profile →</a>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Post New Job</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              type="text" 
              placeholder="Job Title" 
              value={newJob.title}
              onChange={(e) => setNewJob({...newJob, title: e.target.value})}
              className="p-3 border rounded-lg"
            />
            <textarea 
              placeholder="Job Description" 
              rows="2" 
              value={newJob.description}
              onChange={(e) => setNewJob({...newJob, description: e.target.value})}
              className="p-3 border rounded-lg"
            ></textarea>
            <input 
              type="text" 
              placeholder="Location" 
              value={newJob.location}
              onChange={(e) => setNewJob({...newJob, location: e.target.value})}
              className="p-3 border rounded-lg"
            />
            <input 
              type="text" 
              placeholder="Salary Range" 
              value={newJob.salary}
              onChange={(e) => setNewJob({...newJob, salary: e.target.value})}
              className="p-3 border rounded-lg"
            />
            <input 
              type="text" 
              placeholder="Skills Required" 
              value={newJob.skillsRequired}
              onChange={(e) => setNewJob({...newJob, skillsRequired: e.target.value})}
              className="p-3 border rounded-lg"
            />
            <input 
              type="date" 
              placeholder="Application Deadline" 
              value={newJob.deadline}
              onChange={(e) => setNewJob({...newJob, deadline: e.target.value})}
              className="p-3 border rounded-lg"
            />
          </div>
          <button 
            onClick={handlePostJobClick} 
            disabled={!hasProfile}
            className={`mt-4 px-6 py-3 rounded-lg font-medium ${
              hasProfile 
                ? 'bg-purple-600 text-white hover:bg-purple-700' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {hasProfile ? 'Post Job' : 'Complete Profile to Post Jobs'}
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Active Jobs ({jobs.length})</h2>
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading jobs...</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-8">
              <FiPlus className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-4 text-gray-600">No jobs posted yet. Create your first job posting!</p>
            </div>
          ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="p-4 border rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-lg">{job.title}</h3>
                    <p className="text-gray-600">{job.location} • {job.salary}</p>
                    <p className="text-blue-600">{job.applicationCount || 0} applications</p>
                    <p className="text-sm text-gray-500 mt-1">{job.description?.substring(0, 100)}...</p>
                  </div>
                  <div className="space-x-2">
                    <button onClick={() => handleEdit(job)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                      Edit
                    </button>
                    <button onClick={() => handleDeleteClick(job)} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>

        <Snackbar
          open={notification.show}
          autoHideDuration={4000}
          onClose={() => setNotification({ ...notification, show: false })}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert 
            onClose={() => setNotification({ ...notification, show: false })} 
            severity={notification.type} 
            sx={{ width: '100%' }}
          >
            {notification.message}
          </Alert>
        </Snackbar>

        {/* Edit Modal */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Edit Job</h3>
                <p className="text-gray-600">Update job details</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <input 
                  type="text" 
                  placeholder="Job Title"
                  value={editingJob?.title || ''}
                  onChange={(e) => setEditingJob({...editingJob, title: e.target.value})}
                  className="p-3 border rounded-lg"
                />
                <input 
                  type="text" 
                  placeholder="Location"
                  value={editingJob?.location || ''}
                  onChange={(e) => setEditingJob({...editingJob, location: e.target.value})}
                  className="p-3 border rounded-lg"
                />
                <input 
                  type="text" 
                  placeholder="Salary Range"
                  value={editingJob?.salary || ''}
                  onChange={(e) => setEditingJob({...editingJob, salary: e.target.value})}
                  className="p-3 border rounded-lg"
                />
                <input 
                  type="text" 
                  placeholder="Skills Required"
                  value={editingJob?.skillsRequired || ''}
                  onChange={(e) => setEditingJob({...editingJob, skillsRequired: e.target.value})}
                  className="p-3 border rounded-lg"
                />
                <input 
                  type="date" 
                  placeholder="Application Deadline"
                  value={editingJob?.deadline || ''}
                  onChange={(e) => setEditingJob({...editingJob, deadline: e.target.value})}
                  className="p-3 border rounded-lg"
                />
                <textarea 
                  placeholder="Job Description" 
                  rows="3" 
                  value={editingJob?.description || ''}
                  onChange={(e) => setEditingJob({...editingJob, description: e.target.value})}
                  className="md:col-span-2 p-3 border rounded-lg"
                ></textarea>
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors border border-gray-300 rounded-xl hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 text-white px-4 py-3 rounded-xl font-medium transition-all bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                >
                  Update Job
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete/Post Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  modalType === 'delete' ? 'bg-gradient-to-br from-red-500 to-red-600' :
                  'bg-gradient-to-br from-green-500 to-green-600'
                }`}>
                  {modalType === 'delete' ? <FiTrash2 className="text-white text-2xl" /> :
                   <FiCheck className="text-white text-2xl" />}
                </div>
                
                {modalType === 'delete' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Job?</h3>
                    <p className="text-gray-600 mb-2">
                      Delete <strong>{selectedJob?.title}</strong>?
                    </p>
                    <p className="text-sm text-gray-500 mb-6">This action cannot be undone.</p>
                  </>
                )}
                
                {modalType === 'post' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Post Job?</h3>
                    <p className="text-gray-600 mb-6">
                      Post <strong>{newJob.title}</strong> job opening?
                    </p>
                  </>
                )}
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors border border-gray-300 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={modalType === 'delete' ? handleConfirmDelete : handleConfirmPost}
                    className={`flex-1 text-white px-4 py-3 rounded-xl font-medium transition-all ${
                      modalType === 'delete' ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800' :
                      'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
                    }`}
                  >
                    {modalType === 'delete' ? 'Delete' : 'Post Job'}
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

export default RecruiterJobs;