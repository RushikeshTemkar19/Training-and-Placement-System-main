import React, { useEffect } from 'react';
import { Card, CardContent, Typography, Grid, Container } from '@mui/material';
import { FiUsers, FiAward, FiTrendingUp, FiTarget, FiHeart, FiStar, FiGlobe } from 'react-icons/fi';

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900 via-purple-700 to-indigo-800 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2084&q=80" 
            alt="Team collaboration" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <Container maxWidth="lg" className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Typography variant="h2" component="h1" className="font-bold mb-6 text-5xl leading-tight">
                Transforming Careers Through <span className="text-yellow-300">Innovation</span>
              </Typography>
              <div className="space-y-6">
                <Typography variant="h6" className="text-purple-100 leading-relaxed">
                  Our AI-powered Placement Management System revolutionizes how students connect with their dream careers. We bridge the gap between talent and opportunity through cutting-edge technology and personalized guidance.
                </Typography>
                <Typography variant="body1" className="text-purple-200 leading-relaxed">
                  With real-time analytics, smart matching algorithms, and comprehensive career support, we've helped over 5,000 students launch successful careers across 50+ countries.
                </Typography>
                <div className="flex flex-wrap gap-4 mt-8">
                  <div className="flex items-center space-x-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2">
                    <FiGlobe className="text-yellow-300" />
                    <span className="text-sm font-medium">Global Reach</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2">
                    <FiStar className="text-yellow-300" />
                    <span className="text-sm font-medium">AI-Powered</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-4 py-2">
                    <FiHeart className="text-yellow-300" />
                    <span className="text-sm font-medium">Student-First</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <Container maxWidth="lg">
          <div className="text-center mb-16">
            <Typography variant="h3" component="h2" className="font-bold text-gray-900 mb-4">
              Our Mission & Vision
            </Typography>

          </div>
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mr-4">
                    <FiTarget className="text-white text-2xl" />
                  </div>
                  <Typography variant="h5" component="h3" className="font-bold text-gray-900">
                    Our Mission
                  </Typography>
                </div>
                <Typography variant="body1" className="text-gray-600 leading-relaxed mb-4">
                  To democratize access to career opportunities by creating an intelligent platform that matches talent with the right opportunities, regardless of background or location.
                </Typography>
                <div className="w-full h-48 rounded-xl overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Mission" 
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Grid>
            <Grid item xs={12} md={6}>
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mr-4">
                    <FiStar className="text-white text-2xl" />
                  </div>
                  <Typography variant="h5" component="h3" className="font-bold text-gray-900">
                    Our Vision
                  </Typography>
                </div>
                <Typography variant="body1" className="text-gray-600 leading-relaxed mb-4">
                  To become the world's leading career acceleration platform, where every student has access to personalized guidance and unlimited opportunities for professional growth.
                </Typography>
                <div className="w-full h-48 rounded-xl overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Vision" 
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Grid>
          </Grid>
        </Container>
      </section>



      {/* Our Team */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <Container maxWidth="lg">
          <div className="text-center mb-16">
            <Typography variant="h3" component="h2" className="font-bold text-gray-900 mb-4">
              Meet Our Expert Team
            </Typography>
            <Typography variant="h6" className="text-gray-600">
              Passionate professionals dedicated to your career success
            </Typography>
          </div>
          <Grid container spacing={6} justifyContent="center">
            <Grid item xs={12} sm={6} md={4}>
              <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative mb-6">
                  <div className="w-32 h-32 rounded-full mx-auto overflow-hidden border-6 border-purple-200 group-hover:border-purple-400 transition-colors">
                    <img 
                      src="/khetesh.jpg" 
                      alt="Khetesh Choudhary" 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-2 bg-purple-600 w-8 h-8 rounded-full flex items-center justify-center">
                    <Typography variant="caption" className="text-white font-bold">
                      KC
                    </Typography>
                  </div>
                </div>
                <Typography variant="h6" component="h3" className="font-bold mb-2 text-gray-900">
                  Khetesh Choudhary
                </Typography>
                <Typography variant="body2" className="text-purple-600 font-medium mb-3">
                  Backend Developer
                </Typography>
                <Typography variant="body2" className="text-gray-600 ">
                  Expert in scalable systems, AI integration, and database optimization with 8+ years experience.
                </Typography>
              </div>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative mb-6">
                  <div className="w-32 h-32 rounded-full mx-auto overflow-hidden border-6 border-emerald-200 group-hover:border-emerald-400 transition-colors">
                    <img 
                      src="/Rushikesh.jpg" 
                      alt="Rushikesh Temkar" 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-2 bg-emerald-600 w-8 h-8 rounded-full flex items-center justify-center">
                    <Typography variant="caption" className="text-white font-bold">
                      RT
                    </Typography>
                  </div>
                </div>
                <Typography variant="h6" component="h3" className="font-bold mb-2 text-gray-900">
                  Rushikesh Temkar
                </Typography>
                <Typography variant="body2" className="text-emerald-600 font-medium mb-3">
                  Frontend Developer
                </Typography>
                <Typography variant="body2" className="text-gray-600 ">
                  UI/UX specialist with expertise in React, modern design systems, and user experience optimization.
                </Typography>
              </div>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative mb-6">
                  <div className="w-32 h-32 rounded-full mx-auto overflow-hidden border-6 border-orange-200 group-hover:border-orange-400 transition-colors">
                    <img 
                      src="/Komal Jadhav.jpg" 
                      alt="Komal Jadhav" 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-2 bg-orange-600 w-8 h-8 rounded-full flex items-center justify-center">
                    <Typography variant="caption" className="text-white font-bold">
                      KJ
                    </Typography>
                  </div>
                </div>
                <Typography variant="h6" component="h3" className="font-bold mb-2 text-gray-900">
                  Komal Jadhav
                </Typography>
                <Typography variant="body2" className="text-orange-600 font-medium mb-3">
                  Database & API Architect
                </Typography>
                <Typography variant="body2" className="text-gray-600 ">
                  Database optimization expert and API architect with focus on performance and security.
                </Typography>
              </div>
            </Grid>
          </Grid>
        </Container>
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
                <a href="/login" className="group bg-white text-purple-600 hover:bg-gray-100 font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center">
                  Login Now
                </a>
                <a href="/signup" className="group border-2 border-white text-white hover:bg-white hover:text-purple-600 font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300 flex items-center justify-center">
                  Create Account
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;