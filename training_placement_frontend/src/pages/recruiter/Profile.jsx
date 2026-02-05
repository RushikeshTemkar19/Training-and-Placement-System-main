import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { recruiterProfileAPI } from '../../services/api';
import { Alert, Snackbar } from '@mui/material';

const RecruiterProfile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    designation: '',
    officialEmail: '',
    officialPhone: '',
    companyWebsite: '',
    companyAddress: '',
    companyDescription: ''
  });
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    if (user?.id) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const profile = await recruiterProfileAPI.getProfile(user.id);
      setProfileData({
        fullName: profile.fullName || '',
        email: profile.email || '',
        phone: profile.phone || '',
        companyName: profile.companyName || '',
        designation: profile.designation || '',
        officialEmail: profile.officialEmail || '',
        officialPhone: profile.officialPhone || '',
        companyWebsite: profile.companyWebsite || '',
        companyAddress: profile.companyAddress || '',
        companyDescription: profile.companyDescription || ''
      });
    } catch (error) {
      showNotification('Failed to fetch profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
  };

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      await recruiterProfileAPI.updateProfile(user.id, profileData);
      setIsEditing(false);
      showNotification('Profile updated successfully');
      fetchProfile();
    } catch (error) {
      showNotification('Failed to update profile', 'error');
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-purple-600 rounded-3xl p-8 mb-8 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">Recruiter Profile</h1>
              <p className="text-xl">Manage your profile information and company details</p>
            </div>
            <div className="flex items-center space-x-2">
              {!isEditing ? (
                <button
                  onClick={handleEdit}
                  className="bg-white text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition-colors"
                >
                  Edit Profile
                </button>
              ) : (
                <div className="space-x-2">
                  <button
                    onClick={handleSave}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading profile...</p>
          </div>
        ) : (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Profile Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={profileData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{profileData.fullName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              {isEditing ? (
                <input 
                  type="email" 
                  value={profileData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{profileData.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              {isEditing ? (
                <input 
                  type="tel" 
                  value={profileData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{profileData.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={profileData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{profileData.companyName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Designation</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={profileData.designation}
                  onChange={(e) => handleInputChange('designation', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{profileData.designation}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Official Email</label>
              {isEditing ? (
                <input 
                  type="email" 
                  value={profileData.officialEmail}
                  onChange={(e) => handleInputChange('officialEmail', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{profileData.officialEmail}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Official Phone</label>
              {isEditing ? (
                <input 
                  type="tel" 
                  value={profileData.officialPhone}
                  onChange={(e) => handleInputChange('officialPhone', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{profileData.officialPhone}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Website</label>
              {isEditing ? (
                <input 
                  type="url" 
                  value={profileData.companyWebsite}
                  onChange={(e) => handleInputChange('companyWebsite', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="https://example.com"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{profileData.companyWebsite}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Address</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={profileData.companyAddress}
                  onChange={(e) => handleInputChange('companyAddress', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="Company address"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{profileData.companyAddress}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Description</label>
              {isEditing ? (
                <textarea 
                  value={profileData.companyDescription}
                  onChange={(e) => handleInputChange('companyDescription', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  rows="3"
                  placeholder="Brief description of your company"
                />
              ) : (
                <p className="w-full p-3 bg-gray-50 rounded-lg">{profileData.companyDescription}</p>
              )}
            </div>
          </div>
        </div>
        )}
        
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
      </div>
    </div>
  );
};

export default RecruiterProfile;