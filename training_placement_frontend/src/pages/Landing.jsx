import React from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiBriefcase, FiTrendingUp, FiAward, FiArrowRight, FiPlay } from 'react-icons/fi';

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80" 
            alt="Students collaborating" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Your Gateway to <span className="text-yellow-300 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">Success</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-purple-100 leading-relaxed">
                Connecting talented students with leading companies for successful career placements through AI-powered matching
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup" className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:from-yellow-300 hover:to-orange-400 font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center">
                  Get Started <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/about" className="group border-2 border-white text-white hover:bg-white hover:text-purple-600 font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 flex items-center justify-center">
                  <FiPlay className="mr-2" /> About Us
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Company Logos Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Trusted by leading companies</p>
          </div>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll space-x-16">
              <div className="flex space-x-12 items-center min-w-max">
                <div className="flex-shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-10 w-auto hover:scale-110 transition-all" />
                </div>
                <div className="flex-shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="h-8 w-auto hover:scale-110 transition-all" />
                </div>
                <div className="flex-shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="h-8 w-auto hover:scale-110 transition-all" />
                </div>
                <div className="flex-shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" className="h-10 w-auto hover:scale-110 transition-all" />
                </div>
              </div>
              <div className="flex space-x-12 items-center min-w-max">
                <div className="flex-shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-10 w-auto hover:scale-110 transition-all" />
                </div>
                <div className="flex-shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="h-8 w-auto hover:scale-110 transition-all" />
                </div>
                <div className="flex-shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="h-8 w-auto hover:scale-110 transition-all" />
                </div>
                <div className="flex-shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" className="h-10 w-auto hover:scale-110 transition-all" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="text-purple-600">PlacementHub</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive AI-powered platform for training and placement management with real-time analytics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="mb-6">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Student Management" className="w-full h-32 object-cover rounded-xl" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Smart Student Profiles</h3>
              <p className="text-gray-600 leading-relaxed">
                AI-powered profile management with skill assessment and career path recommendations
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="mb-6">
                <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Job Opportunities" className="w-full h-32 object-cover rounded-xl" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Premium Job Matching</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect with Fortune 500 companies through our exclusive partnership network
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="mb-6">
                <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Training Programs" className="w-full h-32 object-cover rounded-xl" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Industry Training</h3>
              <p className="text-gray-600 leading-relaxed">
                Cutting-edge courses in AI, Cloud, and emerging technologies with certification
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="mb-6">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Success Tracking" className="w-full h-32 object-cover rounded-xl" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Success Analytics</h3>
              <p className="text-gray-600 leading-relaxed">
                Real-time progress tracking with predictive analytics and performance insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2084&q=80" alt="Team success" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Impact in Numbers</h2>
            <p className="text-xl text-purple-200">Transforming careers across the globe</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition-all duration-300">
                <div className="text-5xl font-bold mb-3 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">5000+</div>
                <div className="text-purple-200 text-lg font-medium">Students Placed</div>
                <div className="text-purple-300 text-sm mt-2">Across 50+ countries</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition-all duration-300">
                <div className="text-5xl font-bold mb-3 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">500+</div>
                <div className="text-purple-200 text-lg font-medium">Partner Companies</div>
                <div className="text-purple-300 text-sm mt-2">Fortune 500 included</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition-all duration-300">
                <div className="text-5xl font-bold mb-3 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">98%</div>
                <div className="text-purple-200 text-lg font-medium">Placement Rate</div>
                <div className="text-purple-300 text-sm mt-2">Industry leading</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition-all duration-300">
                <div className="text-5xl font-bold mb-3 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">100+</div>
                <div className="text-purple-200 text-lg font-medium">Training Programs</div>
                <div className="text-purple-300 text-sm mt-2">AI & Cloud focused</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black opacity-10"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full opacity-20 transform -translate-x-24 translate-y-24"></div>
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Start Your <span className="text-yellow-300">Journey</span>?
              </h2>
              <p className="text-xl text-purple-100 mb-10 max-w-3xl mx-auto">
                Join thousands of students who have successfully launched their careers with our AI-powered placement platform
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/login" className="group bg-white text-purple-600 hover:bg-gray-100 font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center">
                  Login Now <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/signup" className="group border-2 border-white text-white hover:bg-white hover:text-purple-600 font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300 flex items-center justify-center">
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;