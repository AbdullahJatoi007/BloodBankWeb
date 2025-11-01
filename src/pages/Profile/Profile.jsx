/**
 * Profile Page Component
 * 
 * User profile management page with personal information,
 * account statistics, and settings.
 */

import React, { useState } from 'react';
import { useAuthHook } from '../../hooks/useAuth';
import { BLOOD_GROUPS } from '../../utils/constants';
import Layout from '../../components/Layout/Layout';
import Card, { CardHeader, CardTitle, CardBody } from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import { Input, Select, Label, ErrorMessage, FormRow } from '../../components/UI/FormElements';

const Profile = () => {
  const { userProfile, updateUserProfile } = useAuthHook();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: userProfile?.fullName || '',
    email: userProfile?.email || '',
    phoneNumber: userProfile?.phoneNumber || '',
    location: userProfile?.location || '',
    bloodGroup: userProfile?.bloodGroup || ''
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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
    
    setSaving(true);
    setErrors({});

    try {
      const result = await updateUserProfile(formData);
      if (result.success) {
        setIsEditing(false);
      } else {
        setErrors({ general: result.error });
      }
    } catch (error) {
      setErrors({ general: 'An unexpected error occurred. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  // Handle cancel editing
  const handleCancel = () => {
    setFormData({
      fullName: userProfile?.fullName || '',
      email: userProfile?.email || '',
      phoneNumber: userProfile?.phoneNumber || '',
      location: userProfile?.location || '',
      bloodGroup: userProfile?.bloodGroup || ''
    });
    setErrors({});
    setIsEditing(false);
  };

  // Blood group options
  const bloodGroupOptions = BLOOD_GROUPS.map(group => ({
    value: group,
    label: group
  }));

  // Settings actions
  const handleShareApp = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Blood Bank App',
        text: 'Check out this amazing Blood Bank app!',
        url: window.location.origin
      });
    } else {
      navigator.clipboard.writeText(window.location.origin);
      alert('App link copied to clipboard!');
    }
  };

  const handleContactUs = () => {
    window.open('mailto:support@bloodbank.com?subject=Support Request', '_blank');
  };

  const handleRateUs = () => {
    alert('Thank you for your feedback! ⭐⭐⭐⭐⭐');
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
          <p className="text-gray-600">
            Manage your account information and settings
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Personal Information</CardTitle>
                  {!isEditing && (
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(true)}
                    >
                      Edit Profile
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardBody>
                {!isEditing ? (
                  /* Display Mode */
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                        <span className="text-2xl text-red-600 font-bold">
                          {userProfile?.fullName ? userProfile.fullName.charAt(0).toUpperCase() : 'U'}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {userProfile?.fullName || 'User'}
                        </h3>
                        <p className="text-gray-600">{userProfile?.email}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number
                        </label>
                        <p className="text-gray-900">{userProfile?.phoneNumber || 'Not provided'}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Location
                        </label>
                        <p className="text-gray-900">{userProfile?.location || 'Not provided'}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Blood Group
                        </label>
                        <p className="text-gray-900">{userProfile?.bloodGroup || 'Not specified'}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Member Since
                        </label>
                        <p className="text-gray-900">
                          {userProfile?.createdAt ? new Date(userProfile.createdAt).toLocaleDateString() : 'Unknown'}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Edit Mode */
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

                    {/* Full Name */}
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

                    {/* Email */}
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

                    {/* Phone and Location */}
                    <FormRow>
                      <div>
                        <Label htmlFor="phoneNumber">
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
                      <div>
                        <Label htmlFor="location">
                          Location
                        </Label>
                        <Input
                          id="location"
                          name="location"
                          type="text"
                          value={formData.location}
                          onChange={handleChange}
                          error={errors.location}
                          placeholder="Enter your location"
                          icon="📍"
                        />
                        <ErrorMessage message={errors.location} />
                      </div>
                    </FormRow>

                    {/* Blood Group */}
                    <div>
                      <Label htmlFor="bloodGroup">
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

                    {/* Action Buttons */}
                    <div className="flex justify-end space-x-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleCancel}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        variant="primary"
                        loading={saving}
                      >
                        {saving ? 'Saving...' : 'Save Changes'}
                      </Button>
                    </div>
                  </form>
                )}
              </CardBody>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Account Statistics</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">3</div>
                    <div className="text-sm text-gray-600">Blood Requests</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">2</div>
                    <div className="text-sm text-gray-600">Camps Attended</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">5</div>
                    <div className="text-sm text-gray-600">Donations Made</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">12</div>
                    <div className="text-sm text-gray-600">Lives Saved</div>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  <button
                    onClick={handleShareApp}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    <span className="text-xl">📤</span>
                    <span className="text-sm font-medium">Share App</span>
                  </button>
                  <button
                    onClick={handleContactUs}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    <span className="text-xl">📧</span>
                    <span className="text-sm font-medium">Contact Us</span>
                  </button>
                  <button
                    onClick={handleRateUs}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    <span className="text-xl">⭐</span>
                    <span className="text-sm font-medium">Rate Us</span>
                  </button>
                </div>
              </CardBody>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="space-y-2">
                  <Button variant="primary" size="small" className="w-full">
                    🩸 Request Blood
                  </Button>
                  <Button variant="outline" size="small" className="w-full">
                    📅 View Camps
                  </Button>
                  <Button variant="outline" size="small" className="w-full">
                    🏥 Find Blood Banks
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;

