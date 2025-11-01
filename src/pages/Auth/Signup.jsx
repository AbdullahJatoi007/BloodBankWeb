/**
 * Signup Page Component
 * 
 * User registration form with comprehensive validation.
 * Includes all required fields for blood bank registration.
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthHook } from '../../hooks/useAuth';
import { validateSignupForm } from '../../utils/validators';
import { BLOOD_GROUPS } from '../../utils/constants';
import Card, { CardHeader, CardTitle, CardBody } from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import { Input, Select, Label, ErrorMessage, FormRow } from '../../components/UI/FormElements';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    location: '',
    bloodGroup: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  const { signup } = useAuthHook();
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validation = validateSignupForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Check terms agreement
    if (!formData.agreeToTerms) {
      setErrors({ agreeToTerms: 'You must agree to the terms and conditions' });
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const result = await signup(formData);
      if (result.success) {
        navigate('/home');
      } else {
        setErrors({ general: result.error });
      }
    } catch (error) {
      setErrors({ general: 'An unexpected error occurred. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  // Blood group options
  const bloodGroupOptions = BLOOD_GROUPS.map(group => ({
    value: group,
    label: group
  }));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">🩸</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Join Blood Bank</h2>
          <p className="mt-2 text-sm text-gray-600">
            Create your account to start saving lives
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <CardBody>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* General Error Message */}
              {errors.general && (
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <span className="text-red-400">⚠️</span>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-800">{errors.general}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Full Name Field */}
              <div>
                <Label htmlFor="fullName" required>
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  error={errors.fullName}
                  placeholder="Enter your full name"
                  icon="👤"
                />
                <ErrorMessage message={errors.fullName} />
              </div>

              {/* Email Field */}
              <div>
                <Label htmlFor="email" required>
                  Email Address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="Enter your email"
                  icon="📧"
                />
                <ErrorMessage message={errors.email} />
              </div>

              {/* Phone Number Field */}
              <div>
                <Label htmlFor="phoneNumber" required>
                  Phone Number
                </Label>
                <Input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  error={errors.phoneNumber}
                  placeholder="Enter your phone number"
                  icon="📞"
                />
                <ErrorMessage message={errors.phoneNumber} />
              </div>

              {/* Location Field */}
              <div>
                <Label htmlFor="location" required>
                  Location
                </Label>
                <Input
                  id="location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={handleChange}
                  error={errors.location}
                  placeholder="Enter your city/location"
                  icon="📍"
                />
                <ErrorMessage message={errors.location} />
              </div>

              {/* Blood Group Field */}
              <div>
                <Label htmlFor="bloodGroup" required>
                  Blood Group
                </Label>
                <Select
                  id="bloodGroup"
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  error={errors.bloodGroup}
                  placeholder="Select your blood group"
                  options={bloodGroupOptions}
                />
                <ErrorMessage message={errors.bloodGroup} />
              </div>

              {/* Password Fields */}
              <FormRow>
                <div>
                  <Label htmlFor="password" required>
                    Password
                  </Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                    placeholder="Create a password"
                    icon="🔒"
                  />
                  <ErrorMessage message={errors.password} />
                </div>
                <div>
                  <Label htmlFor="confirmPassword" required>
                    Confirm Password
                  </Label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                    placeholder="Confirm your password"
                    icon="🔒"
                  />
                  <ErrorMessage message={errors.confirmPassword} />
                </div>
              </FormRow>

              {/* Terms Agreement */}
              <div>
                <div className="flex items-center">
                  <input
                    id="agreeToTerms"
                    name="agreeToTerms"
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <label htmlFor="agreeToTerms" className="ml-2 block text-sm text-gray-900">
                    I agree to the{' '}
                    <Link to="/terms" className="text-red-600 hover:text-red-500">
                      Terms and Conditions
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-red-600 hover:text-red-500">
                      Privacy Policy
                    </Link>
                  </label>
                </div>
                <ErrorMessage message={errors.agreeToTerms} />
              </div>

              {/* Submit Button */}
              <div>
                <Button
                  type="submit"
                  variant="primary"
                  size="large"
                  loading={loading}
                  className="w-full"
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
              </div>
            </form>

            {/* Login Link */}
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Already have an account?</span>
                </div>
              </div>

              <div className="mt-6">
                <Link to="/login">
                  <Button variant="outline" size="large" className="w-full">
                    Sign In Instead
                  </Button>
                </Link>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Emergency Contact */}
      <div className="mt-8 text-center">
        <div className="text-sm text-gray-600">
          <span className="font-medium">Emergency?</span>
          <a href="tel:108" className="ml-2 font-medium text-red-600 hover:text-red-500">
            Call 108
          </a>
        </div>
      </div>
    </div>
  );
};

export default Signup;

