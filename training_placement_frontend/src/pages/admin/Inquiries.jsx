import React, { useState, useEffect } from 'react';
import { FiMail, FiEye, FiCheck, FiX, FiTrash2, FiClock, FiUser } from 'react-icons/fi';
import { adminAPI } from '../../services/api';
import { showToast } from '../../utils/toast';

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [filterStatus, setFilterStatus] = useState('ALL');

  useEffect(() => {
    fetchInquiries();
  }, [filterStatus]);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const data = filterStatus === 'ALL' 
        ? await adminAPI.getAllInquiries()
        : await adminAPI.getInquiriesByStatus(filterStatus);
      setInquiries(data || []);
    } catch (error) {
      console.error('Error fetching inquiries:', error);
      if (error.response?.status === 401) {
        alert('Authentication required. Please login as admin.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await adminAPI.updateInquiryStatus(id, status);
      fetchInquiries();
      setShowModal(false);
      const statusText = status.replace('_', ' ').toLowerCase();
      showToast.success(`Inquiry marked as ${statusText} successfully!`);
    } catch (error) {
      console.error('Error updating inquiry status:', error);
      showToast.error('Failed to update inquiry status. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await adminAPI.deleteInquiry(id);
      fetchInquiries();
      setShowModal(false);
      showToast.success('Inquiry deleted successfully!');
    } catch (error) {
      console.error('Error deleting inquiry:', error);
      showToast.error('Failed to delete inquiry. Please try again.');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'NEW': return 'bg-blue-100 text-blue-800';
      case 'IN_PROGRESS': return 'bg-yellow-100 text-yellow-800';
      case 'RESOLVED': return 'bg-green-100 text-green-800';
      case 'CLOSED': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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
          <h1 className="text-4xl font-bold mb-4">Contact Inquiries</h1>
          <p className="text-xl">Manage all contact form submissions and inquiries</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">{inquiries.length}</h3>
            <p className="text-gray-600">Total Inquiries</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-blue-500">
              {inquiries.filter(i => i.status === 'NEW').length}
            </h3>
            <p className="text-gray-600">New Inquiries</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-yellow-500">
              {inquiries.filter(i => i.status === 'IN_PROGRESS').length}
            </h3>
            <p className="text-gray-600">In Progress</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-green-500">
              {inquiries.filter(i => i.status === 'RESOLVED').length}
            </h3>
            <p className="text-gray-600">Resolved</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-2xl font-bold">Inquiries List</h2>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
              >
                <option value="ALL">All Status</option>
                <option value="NEW">New</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
          </div>
          
          {inquiries.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <FiMail className="mx-auto text-4xl mb-4" />
              <p>No inquiries found</p>
            </div>
          ) : (
            inquiries.map((inquiry) => (
              <div key={inquiry.id} className="p-6 border-b hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold">{inquiry.subject}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(inquiry.status)}`}>
                        {inquiry.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <FiUser className="text-sm" />
                        <span>{inquiry.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiMail className="text-sm" />
                        <span>{inquiry.email}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiClock className="text-sm" />
                        <span>{formatDate(inquiry.createdAt)}</span>
                      </div>
                    </div>
                    <p className="text-gray-700 line-clamp-2">{inquiry.message}</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button 
                    onClick={() => {
                      setSelectedInquiry(inquiry);
                      setModalType('view');
                      setShowModal(true);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-1"
                  >
                    <FiEye />
                    <span>View</span>
                  </button>
                  {inquiry.status === 'NEW' && (
                    <button 
                      onClick={() => {
                        setSelectedInquiry(inquiry);
                        setModalType('progress');
                        setShowModal(true);
                      }}
                      className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 flex items-center gap-1"
                    >
                      <FiClock />
                      <span>In Progress</span>
                    </button>
                  )}
                  {(inquiry.status === 'NEW' || inquiry.status === 'IN_PROGRESS') && (
                    <button 
                      onClick={() => {
                        setSelectedInquiry(inquiry);
                        setModalType('resolve');
                        setShowModal(true);
                      }}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center gap-1"
                    >
                      <FiCheck />
                      <span>Resolve</span>
                    </button>
                  )}
                  {inquiry.status === 'RESOLVED' && (
                    <button 
                      onClick={() => {
                        setSelectedInquiry(inquiry);
                        setModalType('close');
                        setShowModal(true);
                      }}
                      className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 flex items-center gap-1"
                    >
                      <FiX />
                      <span>Close</span>
                    </button>
                  )}
                  <button 
                    onClick={() => {
                      setSelectedInquiry(inquiry);
                      setModalType('delete');
                      setShowModal(true);
                    }}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center gap-1"
                  >
                    <FiTrash2 />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal */}
        {showModal && selectedInquiry && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  modalType === 'view' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                  modalType === 'progress' ? 'bg-gradient-to-br from-yellow-500 to-yellow-600' :
                  modalType === 'resolve' ? 'bg-gradient-to-br from-green-500 to-green-600' :
                  modalType === 'close' ? 'bg-gradient-to-br from-gray-500 to-gray-600' :
                  'bg-gradient-to-br from-red-500 to-red-600'
                }`}>
                  {modalType === 'view' ? <FiEye className="text-white text-2xl" /> :
                   modalType === 'progress' ? <FiClock className="text-white text-2xl" /> :
                   modalType === 'resolve' ? <FiCheck className="text-white text-2xl" /> :
                   modalType === 'close' ? <FiX className="text-white text-2xl" /> :
                   <FiTrash2 className="text-white text-2xl" />}
                </div>
                
                {modalType === 'view' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Inquiry Details</h3>
                    <div className="text-left space-y-4 mb-6">
                      <div>
                        <strong>Subject:</strong>
                        <p className="mt-1">{selectedInquiry.subject}</p>
                      </div>
                      <div>
                        <strong>From:</strong>
                        <p className="mt-1">{selectedInquiry.name} ({selectedInquiry.email})</p>
                      </div>
                      <div>
                        <strong>Status:</strong>
                        <span className={`ml-2 px-2 py-1 rounded text-sm ${getStatusColor(selectedInquiry.status)}`}>
                          {selectedInquiry.status.replace('_', ' ')}
                        </span>
                      </div>
                      <div>
                        <strong>Submitted:</strong>
                        <p className="mt-1">{formatDate(selectedInquiry.createdAt)}</p>
                      </div>
                      <div>
                        <strong>Message:</strong>
                        <p className="mt-1 p-3 bg-gray-50 rounded-lg">{selectedInquiry.message}</p>
                      </div>
                    </div>
                  </>
                )}
                
                {modalType === 'progress' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Mark as In Progress?</h3>
                    <p className="text-gray-600 mb-6">Mark inquiry from <strong>{selectedInquiry.name}</strong> as in progress?</p>
                  </>
                )}
                
                {modalType === 'resolve' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Mark as Resolved?</h3>
                    <p className="text-gray-600 mb-6">Mark inquiry from <strong>{selectedInquiry.name}</strong> as resolved?</p>
                  </>
                )}
                
                {modalType === 'close' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Close Inquiry?</h3>
                    <p className="text-gray-600 mb-6">Close inquiry from <strong>{selectedInquiry.name}</strong>?</p>
                  </>
                )}
                
                {modalType === 'delete' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Inquiry?</h3>
                    <p className="text-gray-600 mb-6">Delete inquiry from <strong>{selectedInquiry.name}</strong>? This cannot be undone.</p>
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
                        if (modalType === 'progress') {
                          handleStatusUpdate(selectedInquiry.id, 'IN_PROGRESS');
                        } else if (modalType === 'resolve') {
                          handleStatusUpdate(selectedInquiry.id, 'RESOLVED');
                        } else if (modalType === 'close') {
                          handleStatusUpdate(selectedInquiry.id, 'CLOSED');
                        } else if (modalType === 'delete') {
                          handleDelete(selectedInquiry.id);
                        }
                      }}
                      className={`flex-1 text-white px-4 py-3 rounded-xl font-medium transition-all ${
                        modalType === 'progress' ? 'bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800' :
                        modalType === 'resolve' ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800' :
                        modalType === 'close' ? 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800' :
                        'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800'
                      }`}
                    >
                      {modalType === 'progress' ? 'Mark In Progress' : 
                       modalType === 'resolve' ? 'Mark Resolved' : 
                       modalType === 'close' ? 'Close' : 'Delete'}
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

export default AdminInquiries;