import React, { useState, useEffect } from 'react';
import { FiEdit, FiTrash2, FiCheck, FiBriefcase, FiPlus } from 'react-icons/fi';
import { companiesAPI, jobsAPI } from '../../services/api';

const AdminCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [companyJobs, setCompanyJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '', description: '', website: '', address: ''
  });

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const data = await companiesAPI.getAll();
      setCompanies(data || []);
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      await companiesAPI.create(formData);
      fetchCompanies();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Error creating company:', error);
      alert('Failed to create company');
    }
  };

  const handleUpdate = async () => {
    try {
      await companiesAPI.update(selectedCompany.id, formData);
      fetchCompanies();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Error updating company:', error);
      alert('Failed to update company');
    }
  };

  const handleDelete = async () => {
    try {
      await companiesAPI.delete(selectedCompany.id);
      fetchCompanies();
      setShowModal(false);
    } catch (error) {
      console.error('Error deleting company:', error);
      alert('Failed to delete company');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '', description: '', website: '', address: ''
    });
  };

  const openCreateModal = () => {
    resetForm();
    setModalType('create');
    setShowModal(true);
  };

  const openEditModal = (company) => {
    setSelectedCompany(company);
    setFormData({
      name: company.name || '',
      description: company.description || '',
      website: company.website || '',
      address: company.address || ''
    });
    setModalType('edit');
    setShowModal(true);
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
          <h1 className="text-4xl font-bold mb-4">Company Management</h1>
          <p className="text-xl">Manage all registered companies and recruiters</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">{companies.length}</h3>
            <p className="text-gray-600">Total Companies</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-500">
              {companies.filter(c => c.status === 'ACTIVE').length}
            </h3>
            <p className="text-gray-600">Active Companies</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">
              {companies.reduce((sum, c) => sum + (c.jobCount || 0), 0)}
            </h3>
            <p className="text-gray-600">Total Jobs</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-400">
              {companies.reduce((sum, c) => sum + (c.studentsHired || 0), 0)}
            </h3>
            <p className="text-gray-600">Students Hired</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Companies List</h2>
          </div>
          {companies.map((company) => (
            <div key={company.id} className="p-6 border-b hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{company.name}</h3>
                  <p className="text-purple-600">{company.website}</p>
                  <p className="text-gray-600">{company.address}</p>
                  {company.ownerName ? (
                    <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-sm font-semibold text-blue-800 mb-1">Recruiter Details:</p>
                      <p className="text-sm text-gray-700"><strong>Name:</strong> {company.ownerName}</p>
                      <p className="text-sm text-gray-700"><strong>Email:</strong> {company.ownerEmail}</p>
                      {company.ownerPhone && <p className="text-sm text-gray-700"><strong>Phone:</strong> {company.ownerPhone}</p>}
                    </div>
                  ) : (
                    <div className="mt-2 p-2 bg-gray-50 rounded">
                      <p className="text-sm text-gray-500">No recruiter assigned</p>
                    </div>
                  )}
                </div>
                <span className="px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800">
                  ACTIVE
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <button 
                  onClick={() => {setSelectedCompany(company); setModalType('view'); setShowModal(true);}}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Details
                </button>
                <button 
                  onClick={async () => {
                    setSelectedCompany(company);
                    setModalType('jobs');
                    setJobsLoading(true);
                    try {
                      const allJobs = await jobsAPI.getAll();
                      const companyJobsList = allJobs.filter(job => job.companyId === company.id);
                      setCompanyJobs(companyJobsList);
                    } catch (error) {
                      console.error('Error fetching company jobs:', error);
                      setCompanyJobs([]);
                    } finally {
                      setJobsLoading(false);
                    }
                    setShowModal(true);
                  }}
                  className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                >
                  View Jobs
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl">
              <div className="text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  modalType === 'view' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                  modalType === 'edit' ? 'bg-gradient-to-br from-yellow-500 to-yellow-600' :
                  modalType === 'jobs' ? 'bg-gradient-to-br from-purple-500 to-purple-600' :
                  modalType === 'approve' ? 'bg-gradient-to-br from-green-500 to-green-600' :
                  'bg-gradient-to-br from-red-500 to-red-600'
                }`}>
                  {modalType === 'view' ? <FiBriefcase className="text-white text-2xl" /> :
                   modalType === 'edit' ? <FiEdit className="text-white text-2xl" /> :
                   modalType === 'jobs' ? <FiBriefcase className="text-white text-2xl" /> :
                   modalType === 'approve' ? <FiCheck className="text-white text-2xl" /> :
                   <FiTrash2 className="text-white text-2xl" />}
                </div>
                
                {modalType === 'view' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Company Details</h3>
                    <div className="text-left space-y-2 mb-6">
                      <p><strong>Name:</strong> {selectedCompany?.name}</p>
                      <p><strong>Website:</strong> {selectedCompany?.website}</p>
                      <p><strong>Address:</strong> {selectedCompany?.address}</p>
                      <p><strong>Description:</strong> {selectedCompany?.description}</p>
                      {selectedCompany?.ownerName && (
                        <div className="mt-3 p-3 bg-gray-50 rounded">
                          <p className="font-semibold text-gray-700 mb-2">Recruiter Details:</p>
                          <p><strong>Name:</strong> {selectedCompany.ownerName}</p>
                          <p><strong>Email:</strong> {selectedCompany.ownerEmail}</p>
                          {selectedCompany.ownerPhone && <p><strong>Phone:</strong> {selectedCompany.ownerPhone}</p>}
                        </div>
                      )}
                    </div>
                  </>
                )}
                
                {(modalType === 'create' || modalType === 'edit') && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      {modalType === 'create' ? 'Add New Company' : 'Edit Company'}
                    </h3>
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-xl"
                        placeholder="Company name"
                      />
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-xl"
                        placeholder="Description"
                        rows="3"
                      />

                      <input
                        type="url"
                        value={formData.website}
                        onChange={(e) => setFormData({...formData, website: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-xl"
                        placeholder="Website URL"
                      />
                      <input
                        type="text"
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-xl"
                        placeholder="Address"
                      />

                    </div>
                  </>
                )}
                
                {modalType === 'jobs' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Jobs by {selectedCompany?.name}</h3>
                    <div className="text-left space-y-2 mb-6 max-h-64 overflow-y-auto">
                      {jobsLoading ? (
                        <div className="text-center py-4">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
                          <p className="text-gray-500 mt-2">Loading jobs...</p>
                        </div>
                      ) : companyJobs.length > 0 ? (
                        companyJobs.map((job, index) => (
                          <div key={job.id} className="p-3 bg-gray-50 rounded-lg">
                            <p className="font-semibold">• {job.title}</p>
                            <p className="text-sm text-gray-600">{job.location} • {job.salary}</p>
                            <p className="text-sm text-blue-600">{job.applicationCount || 0} applications</p>
                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold mt-1 ${
                              job.status === 'OPEN' ? 'bg-green-100 text-green-800' :
                              job.status === 'CLOSED' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {job.status}
                            </span>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-center py-4">No jobs posted yet</p>
                      )}
                      <p className="font-semibold mt-3 pt-3 border-t">Total: {companyJobs.length} jobs</p>
                    </div>
                  </>
                )}
                
                {modalType === 'approve' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Approve Company?</h3>
                    <p className="text-gray-600 mb-6">Approve <strong>{selectedCompany?.name}</strong> for campus recruitment?</p>
                  </>
                )}
                
                {modalType === 'delete' && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Company?</h3>
                    <p className="text-gray-600 mb-6">Delete <strong>{selectedCompany?.name}</strong>? This cannot be undone.</p>
                  </>
                )}
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors border border-gray-300 rounded-xl hover:bg-gray-50"
                  >
                    {modalType === 'view' || modalType === 'jobs' ? 'Close' : 'Cancel'}
                  </button>
                  {(modalType === 'edit' || modalType === 'approve' || modalType === 'delete') && (
                    <button
                      onClick={() => {
                        if (modalType === 'create') {
                          handleCreate();
                        } else if (modalType === 'edit') {
                          handleUpdate();
                        } else if (modalType === 'delete') {
                          handleDelete();
                        }
                      }}
                      className={`flex-1 text-white px-4 py-3 rounded-xl font-medium transition-all ${
                        modalType === 'edit' ? 'bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800' :
                        modalType === 'approve' ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800' :
                        'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800'
                      }`}
                    >
                      {modalType === 'create' ? 'Create' : modalType === 'edit' ? 'Update' : 'Delete'}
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

export default AdminCompanies;