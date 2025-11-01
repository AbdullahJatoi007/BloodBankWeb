import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Input, Select } from '../components/ui/FormElements';
import { 
  FaUser, 
  FaEdit, 
  FaSave, 
  FaTimes, 
  FaPhone, 
  FaMapMarkerAlt,
  FaTint,
  FaEnvelope,
  FaShare,
  FaStar,
  FaSignOutAlt,
  FaCamera,
  FaUserCircle,
  FaCalendarAlt
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, userProfile, updateUserProfile, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: userProfile?.fullName || '',
    email: userProfile?.email || '',
    phoneNumber: userProfile?.phoneNumber || '',
    location: userProfile?.location || '',
    bloodGroup: userProfile?.bloodGroup || ''
  });

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const result = await updateUserProfile(formData);
      if (result.success) {
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      fullName: userProfile?.fullName || '',
      email: userProfile?.email || '',
      phoneNumber: userProfile?.phoneNumber || '',
      location: userProfile?.location || '',
      bloodGroup: userProfile?.bloodGroup || ''
    });
    setIsEditing(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error logging out:', error);
      toast.error('Failed to logout');
    }
  };

  const handleShareApp = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Blood Bank App',
        text: 'Check out this amazing Blood Bank app!',
        url: window.location.origin
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.origin);
      toast.success('App link copied to clipboard!');
    }
  };

  const handleContactUs = () => {
    window.open('mailto:support@bloodbank.com?subject=Support Request', '_blank');
  };

  const handleRateUs = () => {
    toast.success('Thank you for your feedback!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Profile</h1>
        <p className="text-blue-100">
          Manage your account information and settings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <Card.Header>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-gray-900">Personal Information</h2>
                {!isEditing && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(true)}
                  >
                    <FaEdit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>
            </Card.Header>
            <Card.Body>
              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                    />
                    
                    <Input
                      label="Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      disabled
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Phone Number"
                      name="phoneNumber"
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                    />
                    
                    <Input
                      label="Location"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                    />
                  </div>

                  <Select
                    label="Blood Group"
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleInputChange}
                    options={[
                      { value: '', label: 'Select blood group' },
                      ...bloodGroups.map(group => ({ value: group, label: group }))
                    ]}
                  />

                  <div className="flex justify-end space-x-3">
                    <Button
                      variant="outline"
                      onClick={handleCancel}
                    >
                      <FaTimes className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                    <Button
                      variant="primary"
                      onClick={handleSave}
                      loading={loading}
                    >
                      <FaSave className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center">
                    <FaUser className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Full Name</p>
                      <p className="text-sm text-gray-600">{userProfile?.fullName || 'Not provided'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <FaEnvelope className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Email</p>
                      <p className="text-sm text-gray-600">{userProfile?.email || 'Not provided'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <FaPhone className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Phone Number</p>
                      <p className="text-sm text-gray-600">{userProfile?.phoneNumber || 'Not provided'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Location</p>
                      <p className="text-sm text-gray-600">{userProfile?.location || 'Not provided'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <FaTint className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Blood Group</p>
                      <p className="text-sm text-gray-600">{userProfile?.bloodGroup || 'Not specified'}</p>
                    </div>
                  </div>
                </div>
              )}
            </Card.Body>
          </Card>

          {/* Profile Picture */}
          <Card>
            <Card.Header>
              <h2 className="text-lg font-medium text-gray-900">Profile Picture</h2>
            </Card.Header>
            <Card.Body>
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  {userProfile?.profilePicture ? (
                    <img
                      className="h-20 w-20 rounded-full object-cover"
                      src={userProfile.profilePicture}
                      alt="Profile"
                    />
                  ) : (
                    <FaUserCircle className="h-20 w-20 text-gray-400" />
                  )}
                </div>
                <div>
                  <Button variant="outline" size="sm">
                    <FaCamera className="h-4 w-4 mr-2" />
                    Change Picture
                  </Button>
                  <p className="text-sm text-gray-500 mt-2">
                    Upload a profile picture to personalize your account
                  </p>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>

        {/* Settings Sidebar */}
        <div className="space-y-6">
          <Card>
            <Card.Header>
              <h2 className="text-lg font-medium text-gray-900">Settings</h2>
            </Card.Header>
            <Card.Body>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={handleShareApp}
                >
                  <FaShare className="h-4 w-4 mr-2" />
                  Share App
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={handleContactUs}
                >
                  <FaEnvelope className="h-4 w-4 mr-2" />
                  Contact Us
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={handleRateUs}
                >
                  <FaStar className="h-4 w-4 mr-2" />
                  Rate Us
                </Button>
                
                <Button
                  variant="danger"
                  className="w-full justify-start"
                  onClick={handleLogout}
                >
                  <FaSignOutAlt className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            </Card.Body>
          </Card>

          {/* Account Stats */}
          <Card>
            <Card.Header>
              <h2 className="text-lg font-medium text-gray-900">Account Statistics</h2>
            </Card.Header>
            <Card.Body>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Member Since</span>
                  <span className="text-sm font-medium text-gray-900">
                    {userProfile?.createdAt ? 
                      new Date(userProfile.createdAt).toLocaleDateString() : 
                      'N/A'
                    }
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Blood Requests</span>
                  <span className="text-sm font-medium text-gray-900">0</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Camps Attended</span>
                  <span className="text-sm font-medium text-gray-900">0</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Donations Made</span>
                  <span className="text-sm font-medium text-gray-900">0</span>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Quick Actions */}
          <Card>
            <Card.Header>
              <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
            </Card.Header>
            <Card.Body>
              <div className="space-y-3">
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => window.location.href = '/blood-requests'}
                >
                  <FaTint className="h-4 w-4 mr-2" />
                  Request Blood
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => window.location.href = '/camps'}
                >
                  <FaCalendarAlt className="h-4 w-4 mr-2" />
                  View Camps
                </Button>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
