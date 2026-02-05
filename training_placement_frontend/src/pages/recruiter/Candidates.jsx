import React, { useState, useEffect } from 'react';
import { FiUsers, FiMapPin, FiCalendar, FiStar, FiMail, FiPhone, FiGraduationCap, FiCode } from 'react-icons/fi';
import Logo from '../../components/Logo';

const RecruiterCandidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    department: 'all',
    skills: '',
    location: 'all'
  });

  useEffect(() => {
    // Mock data
    const mockCandidates = [
      {
        id: 1,
        name: 'Alex Johnson',
        email: 'alex@example.com',
        phone: '+91 9876543210',
        department: 'CSE',
        passing_year: 2024,
        skills: ['React', 'Node.js', 'Python', 'MongoDB'],
        location: 'Mumbai',
        cgpa: 8.5,
        profile_photo: null,
        linkedin_url: 'https://linkedin.com/in/alexjohnson',
        github_url: 'https://github.com/alexjohnson'
      },
      {
        id: 2,
        name: 'Sarah Wilson',
        email: 'sarah@example.com',
        phone: '+91 9876543211',
        department: 'IT',
        passing_year: 2024,
        skills: ['Java', 'Spring Boot', 'MySQL', 'AWS'],
        location: 'Pune',
        cgpa: 9.1,
        profile_photo: null,
        linkedin_url: 'https://linkedin.com/in/sarahwilson',
        github_url: 'https://github.com/sarahwilson'
      },
      {
        id: 3,
        name: 'Michael Chen',
        email: 'michael@example.com',
        phone: '+91 9876543212',
        department: 'CSE',
        passing_year: 2024,
        skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
        location: 'Bangalore',
        cgpa: 8.8,
        profile_photo: null,
        linkedin_url: 'https://linkedin.com/in/michaelchen',
        github_url: 'https://github.com/michaelchen'
      }
    ];
    
    setTimeout(() => {
      setCandidates(mockCandidates);
      setLoading(false);
    }, 1000);
  }, []);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredCandidates = candidates.filter(candidate => {
    if (filters.department !== 'all' && candidate.department !== filters.department) return false;
    if (filters.location !== 'all' && candidate.location !== filters.location) return false;
    if (filters.skills && !candidate.skills.some(skill => 
      skill.toLowerCase().includes(filters.skills.toLowerCase())
    )) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 mb-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
          <div className="relative">
            <h1 className="text-4xl font-bold mb-4">Browse <span className="text-yellow-300">Candidates</span></h1>
            <p className="text-xl text-emerald-100">Discover talented students for your organization</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center">
                <FiGraduationCap className="text-white" />
              </div>
              <select
                value={filters.department}
                onChange={(e) => handleFilterChange('department', e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white shadow-sm"
              >
                <option value="all">All Departments</option>
                <option value="CSE">Computer Science</option>
                <option value="IT">Information Technology</option>
                <option value="ECE">Electronics</option>
                <option value="MECH">Mechanical</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-10 h-10 rounded-xl flex items-center justify-center">
                <FiMapPin className="text-white" />
              </div>
              <select
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white shadow-sm"
              >
                <option value="all">All Locations</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Pune">Pune</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Delhi">Delhi</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-10 h-10 rounded-xl flex items-center justify-center">
                <FiCode className="text-white" />
              </div>
              <input
                type="text"
                placeholder="Search skills..."
                value={filters.skills}
                onChange={(e) => handleFilterChange('skills', e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white shadow-sm"
              />
            </div>
            
            <div className="text-gray-600 flex items-center">
              <span className="font-medium">{filteredCandidates.length}</span> candidates found
            </div>
          </div>
        </div>

        {/* Candidates Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCandidates.map((candidate) => (
            <div key={candidate.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white">
                <div className="flex items-center space-x-4">
                  {candidate.profile_photo ? (
                    <img 
                      src={candidate.profile_photo} 
                      alt={candidate.name}
                      className="w-16 h-16 rounded-full border-4 border-white border-opacity-30 object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full border-4 border-white border-opacity-30 bg-white bg-opacity-20 flex items-center justify-center">
                      <span className="text-white text-xl font-bold">{candidate.name.charAt(0)}</span>
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl font-bold">{candidate.name}</h3>
                    <p className="text-emerald-100">{candidate.department} • {candidate.passing_year}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="space-y-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiMail className="text-white text-sm" />
                    </div>
                    <span className="font-medium text-sm">{candidate.email}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiPhone className="text-white text-sm" />
                    </div>
                    <span className="font-medium text-sm">{candidate.phone}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiMapPin className="text-white text-sm" />
                    </div>
                    <span className="font-medium text-sm">{candidate.location}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                      <FiStar className="text-white text-sm" />
                    </div>
                    <span className="font-medium text-sm">CGPA: {candidate.cgpa}</span>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.slice(0, 4).map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 text-xs font-medium rounded-full border border-emerald-200">
                        {skill}
                      </span>
                    ))}
                    {candidate.skills.length > 4 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        +{candidate.skills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <button className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 px-4 rounded-xl font-medium hover:from-emerald-700 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg text-sm">
                    View Profile
                  </button>
                  <a 
                    href={candidate.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-all"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                    </svg>
                  </a>
                  <a 
                    href={candidate.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 text-white p-3 rounded-xl hover:bg-gray-900 transition-all"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCandidates.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <div className="mx-auto mb-6 opacity-50">
                <Logo size="2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Candidates Found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your filters to find more candidates.</p>
              <button 
                onClick={() => setFilters({ department: 'all', skills: '', location: 'all' })}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-medium hover:from-emerald-700 hover:to-teal-700 transition-all"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruiterCandidates;