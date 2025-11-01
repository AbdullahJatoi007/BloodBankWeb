/**
 * Blood Requests Page Component
 * 
 * Allows users to create blood requests and view existing requests.
 * Includes form validation and request management.
 */

import React, { useState } from 'react';
import { useBloodRequests } from '../../hooks/useFirestore';
import { validateBloodRequestForm } from '../../utils/validators';
import { BLOOD_GROUPS, URGENCY_LEVELS } from '../../utils/constants';
import Layout from '../../components/Layout/Layout';
import Card, { CardHeader, CardTitle, CardBody } from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import { Input, Select, Textarea, Label, ErrorMessage, FormRow } from '../../components/UI/FormElements';
import { getRelativeTime } from '../../utils/helpers';

const BloodRequests = () => {
  const { bloodRequests, loading, createRequest } = useBloodRequests();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    hospital: '',
    contactNumber: '',
    bloodGroup: '',
    urgency: '',
    location: '',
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
    const validation = validateBloodRequestForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      const result = await createRequest(formData);
      if (result.success) {
        // Reset form
        setFormData({
          patientName: '',
          hospital: '',
          contactNumber: '',
          bloodGroup: '',
          urgency: '',
          location: '',
          description: ''
        });
        setShowForm(false);
        alert('Blood request created successfully!');
      } else {
        setErrors({ general: result.error });
      }
    } catch (error) {
      setErrors({ general: 'An unexpected error occurred. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  // Blood group options
  const bloodGroupOptions = BLOOD_GROUPS.map(group => ({
    value: group,
    label: group
  }));

  // Urgency options
  const urgencyOptions = URGENCY_LEVELS.map(level => ({
    value: level.value,
    label: level.label
  }));

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Blood Requests</h1>
          <p className="text-gray-600">
            Request blood for patients or respond to urgent needs in your community
          </p>
        </div>

        {/* Create Request Button */}
        <div className="mb-8">
          <Button
            variant="primary"
            onClick={() => setShowForm(!showForm)}
            className="mb-4"
          >
            {showForm ? 'Cancel' : 'Create Blood Request'}
          </Button>
        </div>

        {/* Create Request Form */}
        {showForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Create New Blood Request</CardTitle>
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

                {/* Patient Name */}
                <div>
                  <Label htmlFor="patientName" required>
                    Patient Name
                  </Label>
                  <Input
                    id="patientName"
                    name="patientName"
                    type="text"
                    value={formData.patientName}
                    onChange={handleChange}
                    error={errors.patientName}
                    placeholder="Enter patient's full name"
                    icon="👤"
                  />
                  <ErrorMessage message={errors.patientName} />
                </div>

                {/* Hospital and Contact */}
                <FormRow>
                  <div>
                    <Label htmlFor="hospital" required>
                      Hospital/Medical Center
                    </Label>
                    <Input
                      id="hospital"
                      name="hospital"
                      type="text"
                      value={formData.hospital}
                      onChange={handleChange}
                      error={errors.hospital}
                      placeholder="Enter hospital name"
                      icon="🏥"
                    />
                    <ErrorMessage message={errors.hospital} />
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

                {/* Blood Group and Urgency */}
                <FormRow>
                  <div>
                    <Label htmlFor="bloodGroup" required>
                      Blood Group Required
                    </Label>
                    <Select
                      id="bloodGroup"
                      name="bloodGroup"
                      value={formData.bloodGroup}
                      onChange={handleChange}
                      error={errors.bloodGroup}
                      placeholder="Select blood group"
                      options={bloodGroupOptions}
                    />
                    <ErrorMessage message={errors.bloodGroup} />
                  </div>
                  <div>
                    <Label htmlFor="urgency" required>
                      Urgency Level
                    </Label>
                    <Select
                      id="urgency"
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleChange}
                      error={errors.urgency}
                      placeholder="Select urgency level"
                      options={urgencyOptions}
                    />
                    <ErrorMessage message={errors.urgency} />
                  </div>
                </FormRow>

                {/* Location */}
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
                    placeholder="Enter city/location"
                    icon="📍"
                  />
                  <ErrorMessage message={errors.location} />
                </div>

                {/* Description */}
                <div>
                  <Label htmlFor="description">
                    Additional Details (Optional)
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    error={errors.description}
                    placeholder="Any additional information about the request..."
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
                    {submitting ? 'Creating Request...' : 'Create Request'}
                  </Button>
                </div>
              </form>
            </CardBody>
          </Card>
        )}

        {/* Blood Requests List */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Blood Requests</h2>
          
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
          ) : bloodRequests.length > 0 ? (
            <div className="space-y-4">
              {bloodRequests.map((request) => (
                <Card key={request.id} className={`border-l-4 ${
                  request.urgency === 'High' ? 'border-red-500 bg-red-50' :
                  request.urgency === 'Medium' ? 'border-yellow-500 bg-yellow-50' :
                  'border-green-500 bg-green-50'
                }`}>
                  <CardBody>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {request.patientName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {request.hospital} • {request.location}
                        </p>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          request.urgency === 'High' ? 'bg-red-100 text-red-800' :
                          request.urgency === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {request.urgency} Priority
                        </span>
                        <span className="text-xs text-gray-500">
                          {getRelativeTime(request.createdAt)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center">
                        <span className="mr-2">🩸</span>
                        <span className="text-sm font-medium">Blood Group: {request.bloodGroup}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">📞</span>
                        <span className="text-sm font-medium">{request.contactNumber}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">📍</span>
                        <span className="text-sm font-medium">{request.location}</span>
                      </div>
                    </div>
                    
                    {request.description && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-700">{request.description}</p>
                      </div>
                    )}
                    
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="small"
                        onClick={() => window.open(`tel:${request.contactNumber}`, '_self')}
                      >
                        📞 Contact
                      </Button>
                      <Button
                        variant="primary"
                        size="small"
                        onClick={() => {
                          if (confirm('Are you available to help with this blood request?')) {
                            alert('Thank you for your willingness to help! The requester will be notified.');
                          }
                        }}
                      >
                        🩸 Help
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🩸</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No Blood Requests</h2>
              <p className="text-gray-600 mb-4">
                Be the first to create a blood request in your community
              </p>
              <Button
                variant="primary"
                onClick={() => setShowForm(true)}
              >
                Create First Request
              </Button>
            </div>
          )}
        </div>

        {/* Emergency Notice */}
        <Card className="mt-8 bg-red-50 border-red-200">
          <CardBody>
            <div className="flex items-center">
              <span className="text-2xl mr-3">🚨</span>
              <div>
                <h3 className="text-lg font-semibold text-red-800">Emergency Blood Need?</h3>
                <p className="text-red-700">
                  For urgent blood requirements, call{' '}
                  <a href="tel:108" className="font-semibold underline">
                    108
                  </a>{' '}
                  immediately or contact the nearest blood bank.
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </Layout>
  );
};

export default BloodRequests;

