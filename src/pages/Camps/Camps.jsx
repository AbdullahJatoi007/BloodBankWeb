/**
 * Camps Page Component
 * 
 * Displays blood donation camps and allows users to create new camps.
 * Includes camp registration functionality and camp management.
 */

import React, { useState } from 'react';
import { useCamps } from '../../hooks/useFirestore';
import { validateCampForm } from '../../utils/validators';
import Layout from '../../components/Layout/Layout';
import Card, { CardHeader, CardTitle, CardBody } from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import { Input, Select, Textarea, Label, ErrorMessage, FormRow } from '../../components/UI/FormElements';
import { getRelativeTime, formatDate } from '../../utils/helpers';

const Camps = () => {
  const { camps, loading, createCamp, registerCamp } = useCamps();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    organizer: '',
    location: '',
    contactNumber: '',
    date: '',
    time: '',
    maxParticipants: '',
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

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
    
    // Validate form
    const validation = validateCampForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      const result = await createCamp(formData);
      if (result.success) {
        // Reset form
        setFormData({
          name: '',
          organizer: '',
          location: '',
          contactNumber: '',
          date: '',
          time: '',
          maxParticipants: '',
          description: ''
        });
        setShowForm(false);
        alert('Camp created successfully!');
      } else {
        setErrors({ general: result.error });
      }
    } catch (error) {
      setErrors({ general: 'An unexpected error occurred. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  // Handle camp registration
  const handleRegisterCamp = async (campId, campName) => {
    if (confirm(`Register for ${campName}?`)) {
      try {
        const result = await registerCamp({
          campId,
          campName,
          registeredAt: new Date().toISOString()
        });
        
        if (result.success) {
          alert(`Successfully registered for ${campName}! You will receive confirmation details soon.`);
        } else {
          alert(result.error);
        }
      } catch (error) {
        alert('Failed to register for camp. Please try again.');
      }
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Blood Donation Camps</h1>
          <p className="text-gray-600">
            Join blood donation camps and make a difference in your community
          </p>
        </div>

        {/* Create Camp Button */}
        <div className="mb-8">
          <Button
            variant="primary"
            onClick={() => setShowForm(!showForm)}
            className="mb-4"
          >
            {showForm ? 'Cancel' : 'Create New Camp'}
          </Button>
        </div>

        {/* Create Camp Form */}
        {showForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Create New Blood Donation Camp</CardTitle>
            </CardHeader>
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

                {/* Camp Name and Organizer */}
                <FormRow>
                  <div>
                    <Label htmlFor="name" required>
                      Camp Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      error={errors.name}
                      placeholder="Enter camp name"
                      icon="📅"
                    />
                    <ErrorMessage message={errors.name} />
                  </div>
                  <div>
                    <Label htmlFor="organizer" required>
                      Organizer
                    </Label>
                    <Input
                      id="organizer"
                      name="organizer"
                      type="text"
                      value={formData.organizer}
                      onChange={handleChange}
                      error={errors.organizer}
                      placeholder="Enter organizer name"
                      icon="👥"
                    />
                    <ErrorMessage message={errors.organizer} />
                  </div>
                </FormRow>

                {/* Location and Contact */}
                <FormRow>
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
                      placeholder="Enter camp location"
                      icon="📍"
                    />
                    <ErrorMessage message={errors.location} />
                  </div>
                  <div>
                    <Label htmlFor="contactNumber" required>
                      Contact Number
                    </Label>
                    <Input
                      id="contactNumber"
                      name="contactNumber"
                      type="tel"
                      value={formData.contactNumber}
                      onChange={handleChange}
                      error={errors.contactNumber}
                      placeholder="Enter contact number"
                      icon="📞"
                    />
                    <ErrorMessage message={errors.contactNumber} />
                  </div>
                </FormRow>

                {/* Date and Time */}
                <FormRow>
                  <div>
                    <Label htmlFor="date" required>
                      Date
                    </Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      error={errors.date}
                    />
                    <ErrorMessage message={errors.date} />
                  </div>
                  <div>
                    <Label htmlFor="time" required>
                      Time
                    </Label>
                    <Input
                      id="time"
                      name="time"
                      type="time"
                      value={formData.time}
                      onChange={handleChange}
                      error={errors.time}
                    />
                    <ErrorMessage message={errors.time} />
                  </div>
                </FormRow>

                {/* Max Participants */}
                <div>
                  <Label htmlFor="maxParticipants">
                    Maximum Participants (Optional)
                  </Label>
                  <Input
                    id="maxParticipants"
                    name="maxParticipants"
                    type="number"
                    value={formData.maxParticipants}
                    onChange={handleChange}
                    error={errors.maxParticipants}
                    placeholder="Enter maximum participants"
                    icon="👥"
                  />
                  <ErrorMessage message={errors.maxParticipants} />
                </div>

                {/* Description */}
                <div>
                  <Label htmlFor="description">
                    Description (Optional)
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    error={errors.description}
                    placeholder="Enter camp description..."
                    rows={3}
                  />
                  <ErrorMessage message={errors.description} />
                </div>

                {/* Submit Button */}
                <div className="flex justify-end space-x-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    loading={submitting}
                  >
                    {submitting ? 'Creating Camp...' : 'Create Camp'}
                  </Button>
                </div>
              </form>
            </CardBody>
          </Card>
        )}

        {/* Camps List */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Blood Donation Camps</h2>
          
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <Card key={i} className="animate-pulse">
                  <CardBody>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </CardBody>
                </Card>
              ))}
            </div>
          ) : camps.length > 0 ? (
            <div className="space-y-4">
              {camps.map((camp) => (
                <Card key={camp.id} className="border-l-4 border-blue-500 hover:shadow-lg transition-shadow duration-200">
                  <CardBody>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {camp.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Organized by {camp.organizer}
                        </p>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          camp.status === 'Active' ? 'bg-green-100 text-green-800' :
                          camp.status === 'Full' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {camp.status}
                        </span>
                        <span className="text-xs text-gray-500">
                          {getRelativeTime(camp.createdAt)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center">
                        <span className="mr-2">📍</span>
                        <span className="text-sm font-medium">{camp.location}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">📅</span>
                        <span className="text-sm font-medium">
                          {formatDate(camp.date)} at {camp.time}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">📞</span>
                        <span className="text-sm font-medium">{camp.contactNumber}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">👥</span>
                        <span className="text-sm font-medium">
                          {camp.registeredCount || 0}/{camp.maxParticipants || 'Unlimited'} registered
                        </span>
                      </div>
                    </div>
                    
                    {camp.description && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-700">{camp.description}</p>
                      </div>
                    )}
                    
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="small"
                        onClick={() => window.open(`tel:${camp.contactNumber}`, '_self')}
                      >
                        📞 Contact
                      </Button>
                      <Button
                        variant="primary"
                        size="small"
                        onClick={() => handleRegisterCamp(camp.id, camp.name)}
                        disabled={camp.status === 'Full' || camp.status === 'Completed'}
                      >
                        📝 Register
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📅</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No Camps Available</h2>
              <p className="text-gray-600 mb-4">
                Be the first to organize a blood donation camp in your community
              </p>
              <Button
                variant="primary"
                onClick={() => setShowForm(true)}
              >
                Create First Camp
              </Button>
            </div>
          )}
        </div>

        {/* Benefits Section */}
        <Card className="mt-8 bg-green-50 border-green-200">
          <CardBody>
            <div className="flex items-center mb-4">
              <span className="text-2xl mr-3">💚</span>
              <h3 className="text-lg font-semibold text-green-800">Benefits of Blood Donation</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center">
                <span className="mr-2">❤️</span>
                <span className="text-sm text-green-700">Reduces risk of heart disease</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">🔬</span>
                <span className="text-sm text-green-700">Free health checkup</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">⚡</span>
                <span className="text-sm text-green-700">Helps maintain healthy iron levels</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">🌟</span>
                <span className="text-sm text-green-700">Saves up to 3 lives</span>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </Layout>
  );
};

export default Camps;

