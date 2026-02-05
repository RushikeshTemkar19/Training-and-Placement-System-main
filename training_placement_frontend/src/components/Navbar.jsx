import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiUser, FiLogOut, FiHome, FiInfo, FiMail, FiGrid, FiBriefcase, FiFileText, FiBook, FiUsers, FiBarChart } from 'react-icons/fi';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const role = (user?.role_lower || user?.role || '').toString().toLowerCase();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const getNavItems = () => {
    if (!isAuthenticated) {
      return [
        { name: 'Home', path: '/', icon: FiHome },
        { name: 'About Us', path: '/about', icon: FiInfo },
        { name: 'Contact Us', path: '/contact', icon: FiMail }
      ];
    }

    switch (role) {
      case 'student':
        return [
          { name: 'Dashboard', path: '/student/dashboard', icon: FiGrid },
          { name: 'Profile', path: '/student/profile', icon: FiUser },
          { name: 'Jobs', path: '/student/jobs', icon: FiBriefcase },
          { name: 'Applications', path: '/student/applications', icon: FiFileText },
          { name: 'Training', path: '/student/training', icon: FiBook }
        ];
      case 'recruiter':
        return [
          { name: 'Dashboard', path: '/recruiter/dashboard', icon: FiGrid },
          { name: 'Post Jobs', path: '/recruiter/jobs', icon: FiBriefcase },
          { name: 'Applications', path: '/recruiter/applications', icon: FiFileText },
          { name: 'Profile', path: '/recruiter/profile', icon: FiUser }
        ];
      case 'admin':
        return [
          { name: 'Dashboard', path: '/admin/dashboard', icon: FiGrid },
          { name: 'Students', path: '/admin/students', icon: FiUsers },
          { name: 'Companies', path: '/admin/companies', icon: FiUsers },
          { name: 'Jobs', path: '/admin/jobs', icon: FiBriefcase },
          { name: 'Training', path: '/admin/training', icon: FiBook },
          { name: 'Inquiries', path: '/admin/inquiries', icon: FiMail }
        ];
      default:
        return [];
    }
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {role !== 'admin' && (
              <Link to="/" className="text-2xl font-bold text-purple-600">
                PlacementHub
              </Link>
            )}
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {getNavItems().map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
                    isActive ? 'bg-purple-600 text-white' : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  <item.icon size={16} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            
            {!isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/login" className={`px-3 py-2 text-sm font-medium transition-colors ${
                  location.pathname === '/login' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:text-purple-600'
                }`}>Login</Link>
                <Link to="/signup" className={`px-3 py-2 text-sm font-medium transition-colors ${
                  location.pathname === '/signup' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:text-purple-600'
                }`}>Sign Up</Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <FiUser className="text-gray-600" />
                  <span className="text-sm font-medium text-gray-600">
                    {user?.full_name || user?.name}
                  </span>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors"
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-purple-600 focus:outline-none"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-50">
              {getNavItems().map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center space-x-2 px-3 py-2 text-base font-medium transition-colors ${
                      isActive ? 'bg-purple-600 text-white' : 'text-gray-700 hover:text-purple-600'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <item.icon size={18} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              
              {!isAuthenticated ? (
                <div className="flex flex-col space-y-2 px-3 py-2">
                  <Link to="/login" className={`block px-3 py-2 text-base font-medium transition-colors text-center ${
                    location.pathname === '/login' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:text-purple-600'
                  }`}>
                    Login
                  </Link>
                  <Link to="/signup" className={`block px-3 py-2 text-base font-medium transition-colors text-center ${
                    location.pathname === '/signup' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:text-purple-600'
                  }`}>
                    Sign Up
                  </Link>
                </div>
              ) : (
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    Welcome, {user?.full_name || user?.name}
                  </p>
                  <button onClick={handleLogout} className="w-full px-3 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors text-center">
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;