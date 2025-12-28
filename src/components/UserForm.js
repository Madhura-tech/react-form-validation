import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const UserForm = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    countryCode: '+91',
    phoneNo: '',
    country: '',
    city: '',
    pan: '',
    aadhaar: ''
  });

  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case 'firstName':
      case 'lastName':
        return value.trim() === '' ? 'This field is required' : '';
      case 'username':
        return value.trim() === '' ? 'Username is required' : 
               value.length < 3 ? 'Username must be at least 3 characters' : '';
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return value.trim() === '' ? 'Email is required' : 
               !emailRegex.test(value) ? 'Invalid email format' : '';
      case 'password':
        return value.trim() === '' ? 'Password is required' : 
               value.length < 6 ? 'Password must be at least 6 characters' : '';
      case 'phoneNo':
        const phoneRegex = /^\d{10}$/;
        return value.trim() === '' ? 'Phone number is required' : 
               !phoneRegex.test(value) ? 'Phone number must be 10 digits' : '';
      case 'country':
      case 'city':
        return value.trim() === '' ? 'This field is required' : '';
      case 'pan':
        const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
        return value.trim() === '' ? 'PAN is required' : 
               !panRegex.test(value) ? 'Invalid PAN format (e.g., ABCDE1234F)' : '';
      case 'aadhaar':
        const aadhaarRegex = /^\d{12}$/;
        return value.trim() === '' ? 'Aadhaar is required' : 
               !aadhaarRegex.test(value) ? 'Aadhaar must be 12 digits' : '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const isFormValid = () => {
    const requiredFields = Object.keys(formData);
    return requiredFields.every(field => {
      const error = validateField(field, formData[field]);
      return error === '';
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid()) {
      navigate('/details', { state: { formData } });
    }
  };

  return (
    <div className="form-container">
      <h2>User Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>First Name *</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={errors.firstName ? 'error' : ''}
            />
            {errors.firstName && <div className="error-message">{errors.firstName}</div>}
          </div>
          <div className="form-group">
            <label>Last Name *</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={errors.lastName ? 'error' : ''}
            />
            {errors.lastName && <div className="error-message">{errors.lastName}</div>}
          </div>
        </div>

        <div className="form-group">
          <label>Username *</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className={errors.username ? 'error' : ''}
          />
          {errors.username && <div className="error-message">{errors.username}</div>}
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <div className="error-message">{errors.email}</div>}
        </div>

        <div className="form-group">
          <label>Password *</label>
          <div className="password-container">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
          {errors.password && <div className="error-message">{errors.password}</div>}
        </div>

        <div className="form-group">
          <label>Phone Number *</label>
          <div className="phone-container">
            <select
              name="countryCode"
              value={formData.countryCode}
              onChange={handleChange}
              className="country-code"
            >
              <option value="+91">+91 (IN)</option>
              <option value="+1">+1 (US)</option>
              <option value="+44">+44 (UK)</option>
              <option value="+61">+61 (AU)</option>
            </select>
            <input
              type="tel"
              name="phoneNo"
              value={formData.phoneNo}
              onChange={handleChange}
              placeholder="1234567890"
              className={errors.phoneNo ? 'error' : ''}
            />
          </div>
          {errors.phoneNo && <div className="error-message">{errors.phoneNo}</div>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Country *</label>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className={errors.country ? 'error' : ''}
            >
              <option value="">Select Country</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
              <option value="Australia">Australia</option>
            </select>
            {errors.country && <div className="error-message">{errors.country}</div>}
          </div>
          <div className="form-group">
            <label>City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className={errors.city ? 'error' : ''}
            />
            {errors.city && <div className="error-message">{errors.city}</div>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>PAN Number *</label>
            <input
              type="text"
              name="pan"
              value={formData.pan}
              onChange={handleChange}
              placeholder="ABCDE1234F"
              className={errors.pan ? 'error' : ''}
            />
            {errors.pan && <div className="error-message">{errors.pan}</div>}
          </div>
          <div className="form-group">
            <label>Aadhaar Number *</label>
            <input
              type="text"
              name="aadhaar"
              value={formData.aadhaar}
              onChange={handleChange}
              placeholder="123456789012"
              className={errors.aadhaar ? 'error' : ''}
            />
            {errors.aadhaar && <div className="error-message">{errors.aadhaar}</div>}
          </div>
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={!isFormValid()}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default UserForm;