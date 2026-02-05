import React, { useState, useEffect } from 'react';
import { FiPlus, FiBook, FiUsers, FiCalendar, FiClock, FiUser, FiEdit, FiTrash2, FiPlay, FiEye } from 'react-icons/fi';
import { adminAPI } from '../../services/api';
import { showToast } from '../../utils/toast';

const AdminTraining = () => {
  const [trainings, setTrainings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showStudentsModal, setShowStudentsModal] = useState(false);
  const [selectedTraining, setSelectedTraining] = useState(null);
  const [enrolledStudents, setEnrolledStudents] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    maxParticipants: '',
    status: 'ACTIVE'
  });

  useEffect(() => {
    fetchTrainings();
  }, []);

  const fetchTrainings = async () => {
    try {
      setLoading(true);
      const data = await adminAPI.getAllTrainings();
      setTrainings(data || []);
    } catch (error) {
      console.error('Error fetching trainings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      const trainingData = {
        title: formData.title,
        description: formData.description,
        startDate: formData.startDate,
        endDate: formData.endDate,
        maxParticipants: parseInt(formData.maxParticipants) || 0,
        status: formData.status
      };
      await adminAPI.createTraining(trainingData);
      fetchTrainings();
      resetForm();
      setShowAddForm(false);
      showToast.success(`Training program "${formData.title}" created successfully!`);
    } catch (error) {
      console.error('Error creating training:', error);
      showToast.error('Failed to create training program');
    }
  };

  const handleUpdate = async () => {
    try {
      const trainingData = {
        title: formData.title,
        description: formData.description,
        startDate: formData.startDate,
        endDate: formData.endDate,
        maxParticipants: parseInt(formData.maxParticipants) || 0,
        status: formData.status
      };
      await adminAPI.updateTraining(selectedTraining.id, trainingData);
      fetchTrainings();
      setShowEditModal(false);
      showToast.success(`Training program "${formData.title}" updated successfully!`);
    } catch (error) {
      console.error('Error updating training:', error);
      showToast.error('Failed to update training program');
    }
  };

  const handleDelete = async (trainingId) => {
    if (!window.confirm('Are you sure you want to delete this training program?')) return;
    
    try {
      await adminAPI.deleteTraining(trainingId);
      fetchTrainings();
      showToast.success('Training program deleted successfully!');
    } catch (error) {
      console.error('Error deleting training:', error);
      showToast.error('Failed to delete training program');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '', description: '', startDate: '', endDate: '', maxParticipants: '', status: 'ACTIVE'
    });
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
          <h1 className="text-4xl font-bold mb-4">Training Management</h1>
          <p className="text-xl">Manage all training programs and courses</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">{trainings.length}</h3>
            <p className="text-gray-600">Total Programs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-500">
              {trainings.filter(t => t.status === 'ACTIVE').length}
            </h3>
            <p className="text-gray-600">Active Programs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-400">
              {trainings.reduce((sum, t) => sum + (t.enrolledCount || t.enrolled_count || 0), 0)}
            </h3>
            <p className="text-gray-600">Total Enrolled</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">92%</h3>
            <p className="text-gray-600">Completion Rate</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-2xl font-bold">Training Programs</h2>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 flex items-center space-x-2"
            >
              <FiPlus />
              <span>Add Training</span>
            </button>
          </div>
          {trainings.map((training) => (
            <div key={training.id} className="p-6 border-b hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{training.title}</h3>
                  <p className="text-purple-600">Start: {new Date(training.startDate).toLocaleDateString()}</p>
                  <p className="text-gray-600">End: {new Date(training.endDate).toLocaleDateString()}</p>
                  <p className="text-gray-600">Enrolled: {training.enrolledCount || training.enrolled_count || 0} / {training.maxParticipants || training.max_participants || 'Unlimited'}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  training.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                  training.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                  training.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {training.status || 'ACTIVE'}
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <button 
                  onClick={() => {
                    setSelectedTraining(training);
                    setShowViewModal(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center space-x-1"
                >
                  <FiEye />
                  <span>View</span>
                </button>
                <button 
                  onClick={() => {
                    setSelectedTraining(training);
                    setFormData({
                      title: training.title,
                      description: training.description,
                      startDate: training.startDate || '',
                      endDate: training.endDate || '',
                      maxParticipants: training.max_participants || '',
                      status: training.status || 'ACTIVE'
                    });
                    setShowEditModal(true);
                  }}
                  className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 flex items-center space-x-1"
                >
                  <FiEdit />
                  <span>Edit</span>
                </button>
                <button 
                  onClick={async () => {
                    setSelectedTraining(training);
                    try {
                      const response = await adminAPI.getTrainingStudents(training.id);
                      setEnrolledStudents(response || []);
                    } catch (error) {
                      console.error('Error fetching students:', error);
                      setEnrolledStudents([]);
                    }
                    setShowStudentsModal(true);
                  }}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center space-x-1"
                >
                  <FiUsers />
                  <span>Students</span>
                </button>

                <button 
                  onClick={() => handleDelete(training.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center space-x-1"
                >
                  <FiTrash2 />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Training Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Add New Training Program</h3>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ×
                </button>
              </div>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                handleCreate();
              }} className="space-y-4">
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Training Title"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    required
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="date"
                      placeholder="Start Date"
                      value={formData.startDate}
                      onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                      required
                    />
                    <input
                      type="date"
                      placeholder="End Date"
                      value={formData.endDate}
                      onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="number"
                      placeholder="Max Participants (0 for unlimited)"
                      value={formData.maxParticipants}
                      onChange={(e) => setFormData({...formData, maxParticipants: e.target.value})}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                      min="0"
                    />
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="ACTIVE">Active</option>
                      <option value="INACTIVE">Inactive</option>
                      <option value="UPCOMING">Upcoming</option>
                      <option value="COMPLETED">Completed</option>
                    </select>
                  </div>
                </div>
                <textarea
                  placeholder="Training Description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 h-24"
                  required
                />
                
                <div className="flex justify-end space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center space-x-2"
                  >
                    <FiBook />
                    <span>Add Training</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* View Training Modal */}
        {showViewModal && selectedTraining && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-2xl w-full mx-4">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Training Details</h3>
                <button onClick={() => setShowViewModal(false)} className="text-gray-500 hover:text-gray-700">×</button>
              </div>
              <div className="space-y-4">
                <div><strong>Title:</strong> {selectedTraining.title}</div>
                <div><strong>Description:</strong> {selectedTraining.description}</div>
                <div><strong>Start Date:</strong> {new Date(selectedTraining.startDate).toLocaleDateString()}</div>
                <div><strong>End Date:</strong> {new Date(selectedTraining.endDate).toLocaleDateString()}</div>
                <div><strong>Enrolled:</strong> {selectedTraining.enrolledCount || selectedTraining.enrolled_count || 0} / {selectedTraining.maxParticipants || selectedTraining.max_participants || 'Unlimited'}</div>
                <div><strong>Status:</strong> {selectedTraining.status || 'ACTIVE'}</div>
              </div>
              <div className="flex justify-end mt-6">
                <button onClick={() => setShowViewModal(false)} className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700">Close</button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Training Modal */}
        {showEditModal && selectedTraining && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Edit Training Program</h3>
                <button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700">×</button>
              </div>
              <form onSubmit={(e) => {
                e.preventDefault();
                handleUpdate();
              }} className="space-y-4">
                <input type="text" placeholder="Training Title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" required />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="date" value={formData.startDate} onChange={(e) => setFormData({...formData, startDate: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" required />
                  <input type="date" value={formData.endDate} onChange={(e) => setFormData({...formData, endDate: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="number" placeholder="Max Participants" value={formData.maxParticipants} onChange={(e) => setFormData({...formData, maxParticipants: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500" min="0" />
                  <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500">
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                    <option value="UPCOMING">Upcoming</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </div>
                <textarea placeholder="Training Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 h-24" required />
                <div className="flex justify-end space-x-4 pt-4">
                  <button type="button" onClick={() => setShowEditModal(false)} className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                  <button type="submit" className="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 flex items-center space-x-2"><FiEdit /><span>Update</span></button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Students Modal */}
        {showStudentsModal && selectedTraining && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Students in {selectedTraining.title}</h3>
                <button onClick={() => setShowStudentsModal(false)} className="text-gray-500 hover:text-gray-700">×</button>
              </div>
              <div className="mb-4">
                <p className="text-gray-600">Total Enrolled: {selectedTraining.enrolledCount || selectedTraining.enrolled_count || 0} / {selectedTraining.maxParticipants || selectedTraining.max_participants || 'Unlimited'}</p>
              </div>
              <div className="space-y-4">
                {enrolledStudents.length > 0 ? enrolledStudents.map((student, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">{student.name.charAt(0)}</div>
                      <div>
                        <h4 className="font-semibold">{student.name}</h4>
                        <p className="text-sm text-gray-600">{student.email} • {student.department}</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">Enrolled: {student.enrolledDate}</div>
                  </div>
                )) : (
                  <div className="text-center py-8 text-gray-500">
                    No students enrolled yet
                  </div>
                )}
              </div>
              <div className="flex justify-end mt-6">
                <button onClick={() => setShowStudentsModal(false)} className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700">Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTraining;