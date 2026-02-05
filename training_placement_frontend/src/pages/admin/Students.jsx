import React, { useState, useEffect } from 'react';
import { FiUser, FiEdit, FiTrash2, FiCheck } from 'react-icons/fi';
import { adminAPI, studentsAPI } from '../../services/api';
import { showToast } from '../../utils/toast';

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [editData, setEditData] = useState({fullName: '', email: '', phone: ''});

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const data = await adminAPI.getAllStudents();
        setStudents(data || []);
      } catch (error) {
        console.error('Error fetching students:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleStatusUpdate = async (userId, status) => {
    try {
      await adminAPI.updateUserStatus(userId, status);
      setStudents(students.map(s => s.id === userId ? {...s, status} : s));
      showToast.success(`Student ${status.toLowerCase()} successfully!`);
    } catch (error) {
      console.error('Error updating status:', error);
      showToast.error('Failed to update student status. Please try again.');
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await adminAPI.deleteUser(userId);
      setStudents(students.filter(s => s.id !== userId));
      showToast.success('Student deleted successfully!');
    } catch (error) {
      console.error('Error deleting user:', error);
      showToast.error('Failed to delete student. Please try again.');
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
          <h1 className="text-4xl font-bold mb-4">Student Management</h1>
          <p className="text-xl">Manage all student records and profiles</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">{students.length}</h3>
            <p className="text-gray-600">Total Students</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-500">
              {students.filter(s => s.status === 'PLACED').length}
            </h3>
            <p className="text-gray-600">Placed Students</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">8.8</h3>
            <p className="text-gray-600">Average CGPA</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Students List</h2>
          </div>
          {students.map((student) => (
            <div key={student.id} className="p-6 border-b hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{student.fullName}</h3>
                  <p className="text-purple-600">{student.role}</p>
                  <p className="text-gray-600">{student.email}</p>
                  <p className="text-gray-600">{student.phone}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  student.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {student.status}
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <button 
                  onClick={() => {setSelectedStudent(student); setModalType('view'); setShowModal(true);}}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Profile
                </button>
                <button 
                  onClick={() => {setSelectedStudent(student); setEditData({fullName: student.fullName, email: student.email, phone: student.phone}); setModalType('edit'); setShowModal(true);}}
                  className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
                >
                  Edit
                </button>
                {student.status === 'ACTIVE' && (
                  <button 
                    onClick={() => {setSelectedStudent(student); setModalType('deactivate'); setShowModal(true);}}
                    className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
                  >
                    Deactivate
                  </button>
                )}
                {student.status === 'INACTIVE' && (
                  <button 
                    onClick={() => {setSelectedStudent(student); setModalType('activate'); setShowModal(true);}}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Activate
                  </button>
                )}
                <button 
                  onClick={() => {setSelectedStudent(student); setModalType('delete'); setShowModal(true);}}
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
                  modalType === 'edit' ? 'bg-gradient-to-br from-yellow-500 to-yellow-600' :
                  modalType === 'place' ? 'bg-gradient-to-br from-green-500 to-green-600' :
                  'bg-gradient-to-br from-red-500 to-red-600'
                }`}>
                  {modalType === 'view' ? <FiUser className="text-white text-2xl" /> :
                   modalType === 'edit' ? <FiEdit className="text-white text-2xl" /> :
                   modalType === 'place' ? <FiCheck className="text-white text-2xl" /> :
                   <FiTrash2 className="text-white text-2xl" />}
                </div>
                
                {modalType === 'view' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Student Profile</h3>
                    <div className="text-left space-y-2 mb-6">
                      <p><strong>Name:</strong> {selectedStudent?.fullName}</p>
                      <p><strong>Email:</strong> {selectedStudent?.email}</p>
                      <p><strong>Phone:</strong> {selectedStudent?.phone}</p>
                      <p><strong>Role:</strong> {selectedStudent?.role}</p>
                      <p><strong>Status:</strong> {selectedStudent?.status}</p>
                    </div>
                  </>
                )}
                
                {modalType === 'edit' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Student</h3>
                    <div className="space-y-4 mb-6">
                      <input
                        type="text"
                        value={editData.fullName}
                        onChange={(e) => setEditData({...editData, fullName: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-xl"
                        placeholder="Full name"
                      />
                      <input
                        type="email"
                        value={editData.email}
                        onChange={(e) => setEditData({...editData, email: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-xl"
                        placeholder="Email"
                      />
                      <input
                        type="tel"
                        value={editData.phone}
                        onChange={(e) => setEditData({...editData, phone: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-xl"
                        placeholder="Phone number"
                      />
                    </div>
                  </>
                )}
                
                {modalType === 'activate' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Activate User?</h3>
                    <p className="text-gray-600 mb-6">Activate <strong>{selectedStudent?.fullName}</strong>?</p>
                  </>
                )}
                
                {modalType === 'deactivate' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Deactivate User?</h3>
                    <p className="text-gray-600 mb-6">Deactivate <strong>{selectedStudent?.fullName}</strong>?</p>
                  </>
                )}
                
                {modalType === 'delete' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Student?</h3>
                    <p className="text-gray-600 mb-6">Delete <strong>{selectedStudent?.fullName}</strong>? This cannot be undone.</p>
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
                      onClick={async () => {
                        if (modalType === 'edit') {
                          try {
                            await studentsAPI.updateProfile(selectedStudent.id, editData);
                            setStudents(students.map(s => s.id === selectedStudent.id ? {...s, ...editData} : s));
                            setShowModal(false);
                            showToast.success('Student profile updated successfully!');
                          } catch (error) {
                            console.error('Error updating student:', error);
                            showToast.error('Failed to update student profile. Please try again.');
                          }
                        } else if (modalType === 'activate') {
                          handleStatusUpdate(selectedStudent.id, 'ACTIVE');
                        } else if (modalType === 'deactivate') {
                          handleStatusUpdate(selectedStudent.id, 'INACTIVE');
                        } else if (modalType === 'delete') {
                          handleDeleteUser(selectedStudent.id);
                        }
                        setShowModal(false);
                      }}
                      className={`flex-1 text-white px-4 py-3 rounded-xl font-medium transition-all ${
                        modalType === 'edit' ? 'bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800' :
                        modalType === 'place' ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800' :
                        'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800'
                      }`}
                    >
                      {modalType === 'edit' ? 'Update' : modalType === 'activate' ? 'Activate' : modalType === 'deactivate' ? 'Deactivate' : 'Delete'}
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

export default AdminStudents;