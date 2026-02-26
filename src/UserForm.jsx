// File: src/UserForm.jsx
import React, { useState } from 'react';
import './UserForm.css';

const UserForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let validationErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      validationErrors.name = 'Name is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      validationErrors.email = 'Email is required';
      isValid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        validationErrors.email = 'Please enter a valid email format';
        isValid = false;
      }
    }

    setErrors(validationErrors);

    if (isValid) {
      setIsSubmitted(true);
    } else {
      setIsSubmitted(false);
    }
  };

  return (
    <div className="form-container">
      <h2>User Information</h2>
      {isSubmitted && (
        <div className="success-message">Form submitted successfully!</div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error-highlight' : ''} 
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error-highlight' : ''}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>
        <button type="submit" className="submit-btn">SUBMIT</button>
      </form>
    </div>
  );
};

export default UserForm;