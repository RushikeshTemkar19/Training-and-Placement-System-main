import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, MenuItem, Typography, Box, Alert, Snackbar, InputAdornment, IconButton } from '@mui/material';
import { FiUserPlus, FiEye, FiEyeOff } from 'react-icons/fi';
import { authAPI } from '../services/api';   // <-- IMPORTANT: real backend API

const Signup = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('student');
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    phone: '',
    gender: '',
    enrollment_no: '',
    department: '',
    passing_year: '',
    name: '',
    website: '',
    address: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({ full_name: '', email: '' });
  const [successMessage, setSuccessMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const departments = [
    'Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 
    'Civil', 'Electrical', 'Chemical', 'Biotechnology'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // clear field error for this field when user edits
    setFieldErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setFieldErrors({ full_name: '', email: '' });

    // Validation regexes
    const nameRegex = /^[A-Za-z]+(?:[ A-Za-z.'-]+)*$/; // letters, spaces and common name punctuation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const errors = {};

    // Validate full name for student signup
    if (role === 'student') {
      const full = (formData.full_name || '').trim();
      if (!full || full.length < 2 || !nameRegex.test(full)) {
        errors.full_name = 'Enter a valid full name (letters and spaces only)';
      }
    }

    // Validate email always
    const emailVal = (formData.email || '').trim();
    if (!emailRegex.test(emailVal)) {
      errors.email = 'Enter a valid email address';
    }

    if (Object.keys(errors).length) {
      setFieldErrors(prev => ({ ...prev, ...errors }));
      setError('Please fix the highlighted fields.');
      setLoading(false);
      return;
    }

    try {
      // PAYLOAD MAPPED FOR BACKEND API
      const payload = {
        fullName: formData.full_name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        role: role.toUpperCase()   // STUDENT or RECRUITER
      };

      // CALL BACKEND SIGNUP API
      await authAPI.signup(payload);

      setSuccessMessage(`${role.charAt(0).toUpperCase() + role.slice(1)} account created successfully!`);
      setShowSuccess(true);
      
      // Navigate after a short delay to show the success message
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStudentFields = () => (
    <>
      <TextField
        name="full_name"
        label="Full Name"
        value={formData.full_name}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        name="enrollment_no"
        label="Enrollment Number"
        value={formData.enrollment_no}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        name="gender"
        label="Gender"
        value={formData.gender}
        onChange={handleChange}
        select
        required
        fullWidth
        margin="normal"
      >
        <MenuItem value="Male">Male</MenuItem>
        <MenuItem value="Female">Female</MenuItem>
        <MenuItem value="Other">Other</MenuItem>
      </TextField>
      <TextField
        name="department"
        label="Department"
        value={formData.department}
        onChange={handleChange}
        select
        required
        fullWidth
        margin="normal"
      >
        {departments.map((dept) => (
          <MenuItem key={dept} value={dept}>{dept}</MenuItem>
        ))}
      </TextField>
      <TextField
        name="passing_year"
        label="Passing Year"
        type="number"
        value={formData.passing_year}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
        inputProps={{ min: 2020, max: 2030 }}
      />
    </>
  );

  const renderRecruiterFields = () => (
    <>
      <TextField
        name="name"
        label="Company Name"
        value={formData.name}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        name="website"
        label="Website"
        value={formData.website}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        name="address"
        label="Address"
        value={formData.address}
        onChange={handleChange}
        multiline
        rows={3}
        fullWidth
        margin="normal"
      />
    </>
  );

  const renderAdminFields = () => (
    <TextField
      name="name"
      label="Full Name"
      value={formData.name}
      onChange={handleChange}
      required
      fullWidth
      margin="normal"
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-emerald-400 to-teal-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FiUserPlus className="text-white text-3xl" />
            </div>
            <Typography variant="h4" component="h2" className="font-bold text-gray-900 mb-2">
              Join PlacementHub
            </Typography>
            <Typography variant="body1" className="text-gray-600">
              Create your account and start your career journey
            </Typography>
          </div>

        <TextField
          name="role"
          label="Account Type"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          select
          required
          fullWidth
          margin="normal"
          className="mb-4"
        >
          <MenuItem value="student">Student</MenuItem>
          <MenuItem value="recruiter">Recruiter</MenuItem>
        </TextField>

        <form onSubmit={handleSubmit}>
          <TextField
            name="full_name"
            label="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            required
            fullWidth
            margin="normal"
            error={!!fieldErrors.full_name}
            helperText={fieldErrors.full_name}
          />
          <TextField
            name="email"
            label="Email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            fullWidth
            margin="normal"
            error={!!fieldErrors.email}
            helperText={fieldErrors.email}
          />
          <TextField
            name="password"
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            required
            fullWidth
            margin="normal"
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
          <TextField
            name="phone"
            label="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            fullWidth
            margin="normal"
          />

          {error && <Alert severity="error" className="mt-4">{error}</Alert>}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            size="large"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg mt-6"
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </Button>

          <Box className="text-center mt-6">
            <Typography variant="body1" className="text-gray-600">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="text-blue-600 hover:text-blue-800 underline font-medium"
              >
                Sign In
              </button>
            </Typography>
          </Box>
        </form>
        </div>
      </div>
      
      <Snackbar
        open={showSuccess}
        autoHideDuration={2000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setShowSuccess(false)} 
          severity="success" 
          sx={{ width: '100%' }}
        >
          {successMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Signup;