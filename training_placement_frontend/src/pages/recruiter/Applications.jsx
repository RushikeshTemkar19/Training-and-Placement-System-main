import React, { useState, useEffect } from 'react';
import { FiUser, FiX } from 'react-icons/fi';
import { applicationsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { showToast } from '../../utils/toast';

const RecruiterApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const fetchApplications = async () => {
      if (!user?.id) return;
      
      try {
        setLoading(true);
        const data = await applicationsAPI.getByRecruiter(user.id);
        setApplications(data || []);
      } catch (error) {
        console.error('Error fetching applications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [user?.id]);

  const handleStatusChangeClick = (app, status) => {
    setSelectedApplication(app);
    setNewStatus(status);
    setShowStatusModal(true);
  };

  const handleConfirmStatusChange = async () => {
    if (!selectedApplication || !newStatus) return;
    
    try {
      await applicationsAPI.updateStatus(selectedApplication.id, newStatus);
      
      // Update local state
      setApplications(applications.map(app => 
        app.id === selectedApplication.id ? {...app, status: newStatus} : app
      ));
      
      // Show success message with email notification info
      if (newStatus === 'SELECTED') {
        showToast.success(`Candidate selected successfully! A notification email has been sent to ${selectedApplication.studentEmail}`);
      } else {
        showToast.success(`Application status updated to ${newStatus.toLowerCase()}`);
      }
      
      setShowStatusModal(false);
      setSelectedApplication(null);
      setNewStatus('');
    } catch (error) {
      console.error('Error updating application status:', error);
      showToast.error('Failed to update application status');
    }
  };

  const handleCancelStatusChange = () => {
    setShowStatusModal(false);
    setSelectedApplication(null);
    setNewStatus('');
  };

  const handleSendEmail = async (app) => {
    try {
      const response = await fetch(`http://localhost:8080/api/applications/${app.id}/send-email`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        showToast.success(`Email sent successfully to ${app.studentEmail}`);
      } else {
        throw new Error('Failed to send email');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      showToast.error('Failed to send email. Please try again.');
    }
  };




  const handleDownloadResume = (candidate) => {
    if (candidate.resumeUrl) {
      const filename = candidate.resumeFileName || `${candidate.studentName}_Resume.pdf`;
      // Extract filename from URL if needed
      const resumeFilename = candidate.resumeUrl.split('/').pop();
      const downloadUrl = `/files/resume/download/${resumeFilename}`;
      
      const fullUrl = `http://localhost:8080${downloadUrl}`;
      
      const a = document.createElement('a');
      a.href = fullUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
      showToast.success(`Downloading ${filename}`);
    } else {
      showToast.error('No resume available for download.');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'SHORTLISTED': return 'bg-blue-100 text-blue-800';
      case 'REJECTED': return 'bg-red-100 text-red-800';
      case 'SELECTED': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    total: applications.length,
    shortlisted: applications.filter(a => a.status === 'SHORTLISTED').length,
    rejected: applications.filter(a => a.status === 'REJECTED').length,
    selected: applications.filter(a => a.status === 'SELECTED').length
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-purple-600 rounded-3xl p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Job Applications</h1>
          <p className="text-xl">Review and manage candidate applications</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">{stats.total}</div>
            <div className="text-gray-600 font-medium">Total Applications</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">{stats.shortlisted}</div>
            <div className="text-gray-600 font-medium">Shortlisted</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-red-600 mb-2">{stats.rejected}</div>
            <div className="text-gray-600 font-medium">Rejected</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">{stats.selected}</div>
            <div className="text-gray-600 font-medium">Selected</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Applications List</h2>
          </div>
          
          {loading ? (
            <div className="p-6 text-center">
              <div className="text-gray-500">Loading applications...</div>
            </div>
          ) : applications.length === 0 ? (
            <div className="p-6 text-center">
              <div className="text-gray-500">No applications found</div>
            </div>
          ) : (
            applications.map((app) => (
              <div key={app.id} className="p-6 border-b hover:bg-gray-50">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{app.studentName}</h3>
                    <p className="text-purple-600 font-medium">Applied for: {app.jobTitle}</p>
                    <p className="text-gray-600">{app.studentEmail}</p>
                    <p className="text-gray-600">{app.studentPhone}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </div>
              
              <div className="flex gap-2 flex-wrap">
                <button 
                  onClick={() => handleDownloadResume(app)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Download Resume
                </button>
                
                {app.status !== 'SHORTLISTED' && (
                  <button 
                    onClick={() => handleStatusChangeClick(app, 'SHORTLISTED')}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Shortlist
                  </button>
                )}
                
                {app.status !== 'REJECTED' && (
                  <button 
                    onClick={() => handleStatusChangeClick(app, 'REJECTED')}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                  >
                    Reject
                  </button>
                )}
                
                {app.status === 'SHORTLISTED' && (
                  <button 
                    onClick={() => handleSendEmail(app)}
                    className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                  >
                    Send Email
                  </button>
                )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Status Change Confirmation Modal */}
        {showStatusModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  newStatus === 'SHORTLISTED' ? 'bg-gradient-to-br from-green-500 to-green-600' :
                  newStatus === 'REJECTED' ? 'bg-gradient-to-br from-red-500 to-red-600' :
                  'bg-gradient-to-br from-purple-500 to-purple-600'
                }`}>
                  <FiUser className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {newStatus === 'SHORTLISTED' ? 'Shortlist Candidate?' :
                   newStatus === 'REJECTED' ? 'Reject Application?' :
                   'Select for Final Round?'}
                </h3>
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">{selectedApplication?.studentName}</span>
                </p>
                <p className="text-gray-600 mb-2">
                  Applied for: <span className="font-semibold text-purple-600">{selectedApplication?.jobTitle}</span>
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  {newStatus === 'REJECTED' 
                    ? 'This will notify the candidate that their application was not successful.'
                    : `This will update the candidate's application status to ${newStatus.toLowerCase()}.`
                  }
                </p>
                
                <div className="flex space-x-3">
                  <button
                    onClick={handleCancelStatusChange}
                    className="flex-1 px-4 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors border border-gray-300 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmStatusChange}
                    className={`flex-1 text-white px-4 py-3 rounded-xl font-medium transition-all ${
                      newStatus === 'SHORTLISTED' ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800' :
                      newStatus === 'REJECTED' ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800' :
                      'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800'
                    }`}
                  >
                    Yes, {newStatus === 'SHORTLISTED' ? 'Shortlist' : newStatus === 'REJECTED' ? 'Reject' : 'Select'}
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

export default RecruiterApplications;