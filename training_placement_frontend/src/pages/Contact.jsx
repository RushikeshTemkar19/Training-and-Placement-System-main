import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from 'react-icons/fi';
import { Card, CardContent, Typography, TextField, Button, Grid, Alert } from '@mui/material';
import toast from 'react-hot-toast';
import { contactAPI } from '../services/api';
import { showToast } from '../utils/toast';
import Logo from '../components/Logo';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const loadingToast = showToast.loading('Sending your message...');
    
    try {
      await contactAPI.create(formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      showToast.success('Message sent successfully! We\'ll get back to you soon.');
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setError('Failed to submit your message. Please try again.');
      showToast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
      toast.dismiss(loadingToast);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
     <section className="relative bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2084&q=80" 
            alt="Contact us" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Typography variant="h2" component="h1" className="font-bold mb-6 text-5xl">
              Get In <span className="text-yellow-300">Touch</span>
            </Typography>
            <div className="text-xl text-purple-100 max-w-2xl mx-auto text-center">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </div>
          </div>
        </div>
      </section>
      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Grid container spacing={6}>
            {/* Contact Form */}
            <Grid item xs={12} lg={8}>
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                    <FiSend className="text-white text-xl" />
                  </div>
                  <Typography variant="h4" component="h2" className="font-bold text-gray-900">
                    Send us a Message
                  </Typography>
                </div>
                  
                  {submitted && (
                    <Alert severity="success" className="mb-6">
                      Thank you for your message! We will get back to you soon.
                    </Alert>
                  )}
                  
                  {error && (
                    <Alert severity="error" className="mb-6">
                      {error}
                    </Alert>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Full Name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          variant="outlined"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Email Address"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          variant="outlined"
                        />
                      </Grid>
                    </Grid>

                    <TextField
                      fullWidth
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      variant="outlined"
                    />

                    <TextField
                      fullWidth
                      label="Message"
                      name="message"
                      multiline
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      variant="outlined"
                      placeholder="Tell us how we can help you..."
                    />

                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      startIcon={<FiSend />}
                      disabled={loading}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-4 rounded-xl font-medium transition-all transform hover:scale-105 disabled:opacity-50"
                    >
                      {loading ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
              </div>
            </Grid>

            {/* Contact Information */}
            <Grid item xs={12} lg={4}>
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 h-full">
                  <Typography variant="h5" component="h3" className="font-bold text-gray-900 mb-6">
                    Get in Touch
                  </Typography>
                  <div className="mb-6">
                    <Typography variant="body1" className="text-gray-600 leading-relaxed">
                      We're here to help and answer any question you might have. We look forward to hearing from you! Reach out to us through any of the following channels.
                    </Typography>
                  </div>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl mr-4">
                          <FiMapPin className="text-white" size={20} />
                        </div>
                        <div>
                          <Typography variant="subtitle1" className="font-semibold text-gray-900">
                            Address
                          </Typography>
                          <Typography variant="body2" className="text-gray-600">
                            CDAC Khargar Mumbai<br />
                            Education District<br />
                            Khargar, State Maharashtra
                          </Typography>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-3 rounded-xl mr-4">
                          <FiPhone className="text-white" size={20} />
                        </div>
                        <div>
                          <Typography variant="subtitle1" className="font-semibold text-gray-900">
                            Phone
                          </Typography>
                          <Typography variant="body2" className="text-gray-600">
                            +91 8104474200<br />
                            +91 7249474292<br/>
                            +91 7020133302
                          </Typography>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-3 rounded-xl mr-4">
                          <FiMail className="text-white" size={20} />
                        </div>
                        <div>
                          <Typography variant="subtitle1" className="font-semibold text-gray-900">
                            Email
                          </Typography>
                          <Typography variant="body2" className="text-gray-600">
                            Cdac@placementhub.com<br />
                            support@placementhub.com
                          </Typography>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <div className="bg-gradient-to-br from-amber-500 to-amber-600 p-3 rounded-xl mr-4">
                          <FiClock className="text-white" size={20} />
                        </div>
                        <div>
                          <Typography variant="subtitle1" className="font-semibold text-gray-900">
                            Office Hours
                          </Typography>
                          <Typography variant="body2" className="text-gray-600">
                            Monday - Friday: 9:00 AM - 6:00 PM<br />
                            Saturday: 10:00 AM - 4:00 PM
                          </Typography>
                        </div>
                      </div>
                    </div>
                </div>


              </div>
            </Grid>
          </Grid>
        </div>
      </section>


    </div>
  );
};

export default Contact;