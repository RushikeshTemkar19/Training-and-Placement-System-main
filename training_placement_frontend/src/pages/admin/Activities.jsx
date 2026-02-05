import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';

const AdminActivities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setLoading(true);
        const data = await adminAPI.getRecentActivities();
        setActivities(data || []);
      } catch (error) {
        console.error('Error fetching activities:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  const getActivityIcon = (entityType) => {
    switch(entityType) {
      case 'USER': return 'U';
      case 'TRAINING': return 'T';
      case 'JOB': return 'J';
      case 'COMPANY': return 'C';
      default: return 'A';
    }
  };

  const getActivityColor = (entityType) => {
    switch(entityType) {
      case 'USER': return 'bg-blue-600';
      case 'TRAINING': return 'bg-green-600';
      case 'JOB': return 'bg-purple-600';
      case 'COMPANY': return 'bg-orange-600';
      default: return 'bg-gray-600';
    }
  };

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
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
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Recent Activities</h1>
          <p className="text-xl">Track all system activities and changes</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">All Activities</h2>
          <div className="space-y-4">
            {activities.length > 0 ? (
              activities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${getActivityColor(activity.entityType)}`}>
                    {getActivityIcon(activity.entityType)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{activity.action}</h3>
                    <p className="text-sm text-gray-600">{activity.userName || 'System'} • {formatTimeAgo(activity.createdAt)}</p>
                    {activity.details && (
                      <p className="text-xs text-gray-500 mt-1">{activity.details}</p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                No activities found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminActivities;