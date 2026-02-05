import React, { useState, useEffect } from 'react';
import { trainingAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { showToast } from '../../utils/toast';
import { FiCalendar, FiUsers, FiClock, FiUser, FiBook } from 'react-icons/fi';
import Logo from '../../components/Logo';

const StudentTraining = () => {
  const { user } = useAuth();
  const [trainings, setTrainings] = useState([]);
  const [enrolledTrainings, setEnrolledTrainings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [selectedTraining, setSelectedTraining] = useState(null);

  useEffect(() => {
    const fetchTrainings = async () => {
      try {
        setLoading(true);
        // Get all available trainings
        const data = await trainingAPI.getAll();
        setTrainings(data || []);
        
        // Get student's enrolled trainings
        if (user?.id) {
          const enrolled = await trainingAPI.getByStudent(user.id);
          setEnrolledTrainings(enrolled || []);
        }
      } catch (error) {
        console.error('Error fetching trainings:', error);
        setTrainings([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTrainings();
  }, [user?.id]);

  const handleEnrollClick = (training) => {
    setSelectedTraining(training);
    setShowEnrollModal(true);
  };

  const handleConfirmEnroll = async () => {
    if (!selectedTraining || !user?.id) return;
    
    try {
      await trainingAPI.enroll(user.id, selectedTraining.id);
      
      // Update local state
      setEnrolledTrainings([...enrolledTrainings, selectedTraining]);
      
      showToast.success(`Successfully enrolled in ${selectedTraining.title}!`);
      
      setShowEnrollModal(false);
      setSelectedTraining(null);
    } catch (error) {
      // show server-provided message if available
      console.error('Error enrolling in training:', error);
      const msg = error?.response?.data?.message || error?.message || 'Failed to enroll in training';
      showToast.error(msg);
    }
  };

  const handleCancelEnroll = () => {
    setShowEnrollModal(false);
    setSelectedTraining(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'UPCOMING': return 'bg-blue-100 text-blue-800';
      case 'ONGOING': return 'bg-yellow-100 text-yellow-800';
      case 'COMPLETED': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-purple-600 to-purple-800 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-4">Training <span className="text-yellow-300">Programs</span></h1>
            <p className="text-xl text-purple-100">Enhance your skills with industry-relevant training programs</p>
          </div>
        </div>



        {/* Training Programs Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trainings.map((training) => (
            <div key={training.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3">
                    <FiBook className="text-white text-2xl" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium bg-white bg-opacity-20 backdrop-blur-sm text-white border border-white border-opacity-30`}>
                    {training.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{training.title}</h3>
                <p className="text-purple-100 text-sm">{training.description}</p>
              </div>
              
              <div className="p-6">

              <div className="space-y-4 mb-6">
                {training.trainer && (
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiUser className="text-white text-sm" />
                    </div>
                    <span className="font-medium">Trainer: {training.trainer.fullName}</span>
                  </div>
                )}
                <div className="flex items-center text-gray-600">
                  <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                    <FiCalendar className="text-white text-sm" />
                  </div>
                  <span className="font-medium">
                    {new Date(training.startDate).toLocaleDateString()} - {new Date(training.endDate).toLocaleDateString()}
                  </span>
                </div>

              </div>



              {/* Action Button */}
              {enrolledTrainings.some(et => et.id === training.id) ? (
                <button
                  disabled
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-xl font-medium shadow-lg cursor-not-allowed"
                >
                  ✓ Enrolled
                </button>
              ) : (
                <button
                  onClick={() => handleEnrollClick(training)}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all transform hover:scale-105 shadow-lg"
                >
                  Enroll Now
                </button>
              )}
              </div>
            </div>
          ))}
        </div>

        {trainings.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <div className="mx-auto mb-6 opacity-50">
                <Logo size="2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Training Programs Available</h3>
              <p className="text-gray-600">Check back later for new training opportunities and skill development programs.</p>
            </div>
          </div>
        )}

        {/* Enrollment Confirmation Modal */}
        {showEnrollModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="text-center">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiBook className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Enroll in Training?
                </h3>
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">{selectedTraining?.title}</span>
                </p>
                {selectedTraining?.trainer && (
                  <p className="text-gray-600 mb-2">
                    Trainer: <span className="font-semibold text-purple-600">{selectedTraining.trainer.fullName}</span>
                  </p>
                )}
                <p className="text-sm text-gray-500 mb-6">
                  {new Date(selectedTraining?.startDate).toLocaleDateString()} - {new Date(selectedTraining?.endDate).toLocaleDateString()}
                </p>
                
                <div className="flex space-x-3">
                  <button
                    onClick={handleCancelEnroll}
                    className="flex-1 px-4 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors border border-gray-300 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmEnroll}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-3 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all"
                  >
                    Yes, Enroll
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

export default StudentTraining;