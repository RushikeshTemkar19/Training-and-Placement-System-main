import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { showToast } from '../utils/toast';
import { TextField, Button, Typography, Alert, InputAdornment, IconButton } from '@mui/material';
import { FiUser, FiEye, FiEyeOff } from 'react-icons/fi';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // REAL BACKEND CALL (NO MOCK)
      const userData = await authAPI.login(formData.email, formData.password);

      // userData = { id, fullName, email, role }
      login(userData);
      showToast.success(`Welcome back, ${userData.fullName}!`);

      // Redirect based on backend role
      switch (userData.role) {
        case 'STUDENT':
          navigate('/student/dashboard');
          break;
        case 'RECRUITER':
          navigate('/recruiter/dashboard');
          break;
        case 'ADMIN':
          navigate('/admin/dashboard');
          break;
        default:
          navigate('/');
      }

    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Invalid credentials. Please try again.';
      setError(errorMsg);
      showToast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mr-4">
                <FiUser className="text-white text-3xl" />
              </div>
              <Typography variant="h4" component="h2" className="font-bold text-gray-900">
                Welcome Back
              </Typography>
            </div>
            <Typography variant="body1" className="text-gray-600">
              Sign in to your account or{' '}
              <Link to="/signup" className="font-medium text-blue-600 hover:text-blue-800 underline">
                create a new account
              </Link>
            </Typography>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <Alert severity="error" className="mb-4">
                {error}
              </Alert>
            )}

            <TextField
              fullWidth
              label="Email address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              variant="outlined"
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              required
              variant="outlined"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isLoading}
              size="large"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg"
            >
              {isLoading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Login;