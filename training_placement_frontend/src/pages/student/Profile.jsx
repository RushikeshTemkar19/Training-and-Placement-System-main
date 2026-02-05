import { useState, useEffect } from 'react';
import { FiUser, FiHome, FiGlobe, FiBook, FiCpu, FiFileText, FiCompass, FiSave, FiX, FiEdit, FiUpload } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { studentProfileAPI } from '../../services/api';

const StudentProfile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    gender: '',
    enrollmentNo: '',
    department: '',
    passingYear: '',
    dob: '',
    age: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    nationality: 'Indian',
    profilePhoto: '',
    linkedinUrl: '',
    githubUrl: '',
    portfolioUrl: '',
    education: [{ level: '', institute: '', startYear: '', endYear: '', percentage: '' }],
    experience: [{ role: '', company: '', startDate: '', endDate: '', description: '' }],
    skills: [''],
    projects: [{ title: '', description: '', technologies: '', link: '' }],
    resumeLinks: [{ fileName: '', url: '' }],
    careerInterests: '',
    preferredJobLocation: '',
    placementStatus: 'REGISTERED'
  });

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.id) return;
      
      try {
        setLoading(true);
        const profile = await studentProfileAPI.getProfile(user.id);
        
        // Parse JSON fields
        const education = profile.educationJson ? JSON.parse(profile.educationJson) : [{ level: '', institute: '', startYear: '', endYear: '', percentage: '' }];
        const skills = profile.skillsJson ? JSON.parse(profile.skillsJson) : [''];
        const projects = profile.projectsJson ? JSON.parse(profile.projectsJson) : [{ title: '', description: '', technologies: '', link: '' }];
        const resumeLinks = profile.resumeLinksJson ? JSON.parse(profile.resumeLinksJson) : [{ fileName: '', url: '' }];
        
        setFormData({
          ...profile,
          education,
          skills,
          projects,
          resumeLinks,
          experience: [{ role: '', company: '', startDate: '', endDate: '', description: '' }]
        });
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user?.id]);

  const handleInputChange = (field, value) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Auto-calculate age when DOB changes
      if (field === 'dob' && value) {
        const today = new Date();
        const birthDate = new Date(value);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        newData.age = age.toString();
      }
      
      return newData;
    });
  };

  const handleArrayChange = (arrayName, index, field, value) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addArrayItem = (arrayName, template) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: [...prev[arrayName], template]
    }));
  };

  const removeArrayItem = (arrayName, index) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const profileData = {
        ...formData,
        educationJson: JSON.stringify(formData.education),
        skillsJson: JSON.stringify(formData.skills),
        projectsJson: JSON.stringify(formData.projects),
        resumeLinksJson: JSON.stringify(formData.resumeLinks),
        experienceJson: JSON.stringify(formData.experience)
      };
      
      await studentProfileAPI.updateProfile(user.id, profileData);
      setIsEditing(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };
  
  const handleResumeUpload = async (file, index) => {
    if (!file) return;
    
    try {
      setUploading(true);
      const response = await studentProfileAPI.uploadResume(user.id, file);
      
      const newResumeLinks = [...formData.resumeLinks];
      newResumeLinks[index] = {
        fileName: response.fileName,
        url: response.url
      };
      
      setFormData(prev => ({
        ...prev,
        resumeLinks: newResumeLinks
      }));
      
      alert('Resume uploaded successfully!');
    } catch (error) {
      console.error('Error uploading resume:', error);
      alert('Failed to upload resume. Please try again.');
    } finally {
      setUploading(false);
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative text-center">
            <h1 className="text-4xl font-bold mb-4">Complete Your <span className="text-yellow-300">Profile</span></h1>
            <p className="text-xl text-purple-100">Build a comprehensive profile to attract top recruiters</p>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <FiUser className="text-white text-xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors"
                  required
                  disabled={!isEditing}
                />
                <input
                  type="email"
                  placeholder="yourname@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors"
                  required
                  disabled={!isEditing}
                />
                <input
                  type="tel"
                  placeholder="+91 9876543210"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                  disabled={!isEditing}
                />
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 appearance-none bg-white"
                  required
                  disabled={!isEditing}
                >
                  <option value="">Select Gender</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => handleInputChange('dob', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                  disabled={!isEditing}
                />
                <input
                  type="number"
                  placeholder="Age (auto-calculated from DOB)"
                  value={formData.age}
                  className="w-full p-3 border rounded-lg bg-gray-100 text-gray-600"
                  readOnly
                />
                <input
                  type="text"
                  placeholder="e.g., KIT2021CSE045"
                  value={formData.enrollmentNo}
                  onChange={(e) => handleInputChange('enrollmentNo', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
                <select
                  value={formData.department}
                  onChange={(e) => handleInputChange('department', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                >
                  <option value="">Select Department</option>
                  <option value="CSE">CSE</option>
                  <option value="IT">IT</option>
                  <option value="ECE">ECE</option>
                  <option value="MECH">MECH</option>
                  <option value="CIVIL">CIVIL</option>
                  <option value="ELECTRICAL">ELECTRICAL</option>
                  <option value="OTHER">OTHER</option>
                </select>
                <input
                  type="number"
                  placeholder="2025"
                  value={formData.passingYear}
                  onChange={(e) => handleInputChange('passingYear', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
            </div>

            {/* Address Information */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <FiHome className="text-white text-xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Address Information</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="House No, Street, Area"
                  value={formData.addressLine1}
                  onChange={(e) => handleInputChange('addressLine1', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Landmark or Apartment Details"
                  value={formData.addressLine2}
                  onChange={(e) => handleInputChange('addressLine2', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="text"
                  placeholder="Enter your city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Enter your state"
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
                <input
                  type="text"
                  placeholder="400706"
                  value={formData.pincode}
                  onChange={(e) => handleInputChange('pincode', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Indian"
                  value={formData.nationality}
                  onChange={(e) => handleInputChange('nationality', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
            </div>

            {/* Online Presence */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <FiGlobe className="text-white text-xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Online Presence</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="url"
                  placeholder="https://image-link.jpg"
                  value={formData.profilePhoto}
                  onChange={(e) => handleInputChange('profilePhoto', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="url"
                  placeholder="https://linkedin.com/in/username"
                  value={formData.linkedinUrl}
                  onChange={(e) => handleInputChange('linkedinUrl', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="url"
                  placeholder="https://github.com/username"
                  value={formData.githubUrl}
                  onChange={(e) => handleInputChange('githubUrl', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="url"
                  placeholder="https://yourportfolio.com"
                  value={formData.portfolioUrl}
                  onChange={(e) => handleInputChange('portfolioUrl', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Education */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <FiBook className="text-white text-xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Education Details</h2>
              </div>
              {formData.education.map((edu, index) => (
                <div key={index} className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium">Education {index + 1}</h3>
                    {formData.education.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeArrayItem('education', index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="e.g., BTECH, HSC, SSC"
                      value={edu.level}
                      onChange={(e) => handleArrayChange('education', index, 'level', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="text"
                      placeholder="Institute Name"
                      value={edu.institute}
                      onChange={(e) => handleArrayChange('education', index, 'institute', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="number"
                      placeholder="Start Year"
                      value={edu.startYear}
                      onChange={(e) => handleArrayChange('education', index, 'startYear', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="number"
                      placeholder="End Year"
                      value={edu.endYear}
                      onChange={(e) => handleArrayChange('education', index, 'endYear', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="number"
                      placeholder="Percentage/CGPA"
                      value={edu.percentage}
                      onChange={(e) => handleArrayChange('education', index, 'percentage', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('education', { level: '', institute: '', startYear: '', endYear: '', percentage: '' })}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
              >
                Add Education
              </button>
            </div>

            {/* Skills */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <FiCpu className="text-white text-xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Skills</h2>
              </div>
              {formData.skills.map((skill, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="e.g., Java, React, Spring Boot, SQL"
                    value={skill}
                    onChange={(e) => {
                      const newSkills = [...formData.skills];
                      newSkills[index] = e.target.value;
                      setFormData(prev => ({ ...prev, skills: newSkills }));
                    }}
                    className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                  {formData.skills.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem('skills', index)}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('skills', '')}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
              >
                Add Skill
              </button>
            </div>

            {/* Resume Upload */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <FiFileText className="text-white text-xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Resume Upload</h2>
              </div>
              {formData.resumeLinks.map((resume, index) => (
                <div key={index} className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium">Resume {index + 1}</h3>
                    {formData.resumeLinks.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeArrayItem('resumeLinks', index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="File name (e.g., Resume.pdf)"
                      value={resume.fileName}
                      onChange={(e) => handleArrayChange('resumeLinks', index, 'fileName', e.target.value)}
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                    <div className="flex gap-2">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            handleResumeUpload(file, index);
                          }
                        }}
                        className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        disabled={uploading || !isEditing}
                      />
                      {uploading && (
                        <div className="flex items-center px-4 py-3 bg-blue-100 rounded-lg">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                          <span className="text-blue-600 text-sm">Uploading...</span>
                        </div>
                      )}
                    </div>
                    {resume.url && (
                      <div className="text-sm text-green-600">
                        ✓ Resume uploaded: {resume.fileName || 'File'}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('resumeLinks', { fileName: '', url: '' })}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
              >
                Add Another Resume
              </button>
            </div>

            {/* Career Section */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <FiCompass className="text-white text-xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Career Preferences</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="e.g., Full Stack Developer, Data Science, Cloud"
                  value={formData.careerInterests}
                  onChange={(e) => handleInputChange('careerInterests', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="text"
                  placeholder="e.g., Mumbai, Pune, Bangalore"
                  value={formData.preferredJobLocation}
                  onChange={(e) => handleInputChange('preferredJobLocation', e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="text-center pt-8 border-t border-gray-200">
              {isSaved && (
                <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  ✅ Profile saved successfully!
                </div>
              )}
              {isEditing ? (
                <div className="space-x-4">
                  <button
                    type="submit"
                    className="px-12 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold text-lg rounded-2xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 shadow-lg"
                  >
                    <FiSave className="inline mr-2" /> Save Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-12 py-4 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold text-lg rounded-2xl hover:from-gray-600 hover:to-gray-700 transition-all transform hover:scale-105 shadow-lg"
                  >
                    <FiX className="inline mr-2" /> Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleEdit}
                  className="px-12 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-lg rounded-2xl hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  <FiEdit className="inline mr-2" /> Edit Profile
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;