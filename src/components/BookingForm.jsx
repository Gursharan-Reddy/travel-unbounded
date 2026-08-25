'use client';

import { useState } from 'react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    countryCode: '+91',
    contactNumber: '',
    email: '',
    dateOfTravel: '',
    numberOfPeople: 1,
    hotelCategory: 'Deluxe',
    numberOfChildren: 0
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
    if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact Number is required.';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format.';
    }

    if (!formData.dateOfTravel) {
      newErrors.dateOfTravel = 'Date of Travel is required.';
    } else {
      const selectedDate = new Date(formData.dateOfTravel);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate <= today) {
        newErrors.dateOfTravel = 'Travel date must be a future date.';
      }
    }

    if (Number(formData.numberOfPeople) < 1) {
      newErrors.numberOfPeople = 'At least 1 person is required.';
    }

    if (Number(formData.numberOfChildren) < 0) {
      newErrors.numberOfChildren = 'Children cannot be negative.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!validate()) return;

    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMessage('Thank you! Our travel expert will contact you within 24 hours.');
        setFormData({
          fullName: '',
          countryCode: '+91',
          contactNumber: '',
          email: '',
          dateOfTravel: '',
          numberOfPeople: 1,
          hotelCategory: 'Deluxe',
          numberOfChildren: 0
        });
        setErrors({});
      } else {
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setErrorMessage('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Plan Your Journey</h2>

      {successMessage && <div className="alert-success">{successMessage}</div>}
      {errorMessage && <div className="alert-error">{errorMessage}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="fullName">Full Name *</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            className="form-control"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
          />
          {errors.fullName && <div className="error-text">{errors.fullName}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="contactNumber">Contact Number *</label>
          <div className="phone-group">
            <select
              name="countryCode"
              className="form-control"
              value={formData.countryCode}
              onChange={handleChange}
            >
              <option value="+91">+91 (India)</option>
              <option value="+1">+1 (USA)</option>
              <option value="+44">+44 (UK)</option>
              <option value="+61">+61 (Australia)</option>
              <option value="+254">+254 (Kenya)</option>
            </select>
            <input
              type="tel"
              id="contactNumber"
              name="contactNumber"
              className="form-control"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="9876543210"
            />
          </div>
          {errors.contactNumber && <div className="error-text">{errors.contactNumber}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />
          {errors.email && <div className="error-text">{errors.email}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="dateOfTravel">Date of Travel *</label>
          <input
            type="date"
            id="dateOfTravel"
            name="dateOfTravel"
            className="form-control"
            value={formData.dateOfTravel}
            onChange={handleChange}
          />
          {errors.dateOfTravel && <div className="error-text">{errors.dateOfTravel}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="numberOfPeople">Number of People *</label>
          <input
            type="number"
            id="numberOfPeople"
            name="numberOfPeople"
            className="form-control"
            min="1"
            value={formData.numberOfPeople}
            onChange={handleChange}
          />
          {errors.numberOfPeople && <div className="error-text">{errors.numberOfPeople}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="hotelCategory">Hotel Category *</label>
          <select
            id="hotelCategory"
            name="hotelCategory"
            className="form-control"
            value={formData.hotelCategory}
            onChange={handleChange}
          >
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Luxury">Luxury</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="numberOfChildren">Number of Children (Optional)</label>
          <input
            type="number"
            id="numberOfChildren"
            name="numberOfChildren"
            className="form-control"
            min="0"
            value={formData.numberOfChildren}
            onChange={handleChange}
          />
          {errors.numberOfChildren && <div className="error-text">{errors.numberOfChildren}</div>}
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={submitting}>
          {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
        </button>
      </form>
    </div>
  );
}