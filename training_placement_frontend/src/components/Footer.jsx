import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiLinkedin, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-purple-400 mb-4">PlacementHub</h3>
            <p className="text-gray-300 mb-4">
              Connecting talented students with leading companies. Your gateway to successful career placements and professional growth.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <FiLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <FiInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-purple-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-purple-400 transition-colors">Contact</Link></li>
              <li><Link to="/login" className="text-gray-300 hover:text-purple-400 transition-colors">Login</Link></li>
              <li><Link to="/signup" className="text-gray-300 hover:text-purple-400 transition-colors">Sign Up</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p className="flex items-center">
                <FiMapPin className="mr-2" size={16} />
                CDAC Khargar Mumbai
              </p>
              <p className="flex items-center">
                <FiPhone className="mr-2" size={16} />
                +91 8104474200
              </p>
              <p className="flex items-center">
                <FiMail className="mr-2" size={16} />
                cdac@placementhub.com
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-8 pt-8">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent opacity-30"></div>
          <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-20"></div>
          <div className="text-center">
            <p className="text-gray-400">
              © 2025 PlacementHub. All rights reserved. | 
              <Link to="/" className="hover:text-purple-400 ml-1 transition-colors">Privacy Policy</Link> | 
              <Link to="/" className="hover:text-purple-400 ml-1 transition-colors">Terms of Service</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;