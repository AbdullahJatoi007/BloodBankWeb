import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase/config';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  limit,
  where 
} from 'firebase/firestore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Input, Textarea, Select } from '../components/ui/FormElements';
import { 
  FaHeartbeat, 
  FaPlus, 
  FaPhone, 
  FaMapMarkerAlt,
  FaClock,
  FaExclamationTriangle,
  FaUser,
  FaHospital
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const BloodRequests = () => {
  const { user, userProfile } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    patientName: '',
    hospital: '',
    contactNumber: '',
    bloodGroup: '',
    urgency: 'Medium',
    additionalInfo: '',
    location: ''
  });

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const urgencyLevels = [
    { value: 'Low', label: 'Low - Can wait 24-48 hours' },
    { value: 'Medium', label: 'Medium - Needs within 12-24 hours' },
    { value: 'High', label: 'High - Emergency - Needs immediately' }
  ];

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const requestsQuery = query(
          collection(db, 'bloodRequests'),
          orderBy('createdAt', 'desc'),
          limit(20)
        );
        const snapshot = await getDocs(requestsQuery);
        const requestsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setRequests(requestsData);
      } catch (error) {
        console.error('Error fetching blood requests:', error);
        toast.error('Failed to fetch blood requests');
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please login to submit a blood request');
      return;
    }

    setSubmitting(true);
    
    try {
      const requestData = {
        ...formData,
        userId: user.uid,
        userName: userProfile?.fullName || 'Anonymous',
        userEmail: user.email,
        createdAt: new Date().toISOString(),
        status: 'Active',
        responses: []
      };

      await addDoc(collection(db, 'bloodRequests'), requestData);
      
      toast.success('Blood request submitted successfully!');
      setFormData({
        patientName: '',
        hospital: '',
        contactNumber: '',
        bloodGroup: '',
        urgency: 'Medium',
        additionalInfo: '',
        location: ''
      });
      setShowForm(false);
      
      // Refresh the requests list
      const requestsQuery = query(
        collection(db, 'bloodRequests'),
        orderBy('createdAt', 'desc'),
        limit(20)
      );
      const snapshot = await getDocs(requestsQuery);
      const requestsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRequests(requestsData);
      
    } catch (error) {
      console.error('Error submitting blood request:', error);
      toast.error('Failed to submit blood request');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCallRequester = (contactNumber) => {
    window.open(`tel:${contactNumber}`, '_self');
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyIcon = (urgency) => {
    switch (urgency) {
      case 'High':
        return <FaExclamationTriangle className="h-4 w-4" />;
      case 'Medium':
        return <FaClock className="h-4 w-4" />;
      case 'Low':
        return <FaHeartbeat className="h-4 w-4" />;
      default:
        return <FaHeartbeat className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Blood Requests</h1>
        <p className="text-red-100">
          Submit a blood request or help someone in need
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          variant="primary"
          onClick={() => setShowForm(!showForm)}
          className="flex items-center"
        >
          <FaPlus className="h-4 w-4 mr-2" />
          {showForm ? 'Cancel Request' : 'Submit Blood Request'}
        </Button>
      </div>

      {/* Blood Request Form */}
      {showForm && (
        <Card>
          <Card.Header>
            <h2 className="text-lg font-medium text-gray-900">Submit Blood Request</h2>
          </Card.Header>
          <Card.Body>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Patient Name"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter patient's full name"
                />
                
                <Input
                  label="Contact Number"
                  name="contactNumber"
                  type="tel"
                  value={formData.contactNumber}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter contact number"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Hospital Name"
                  name="hospital"
                  value={formData.hospital}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter hospital name"
                />
                
                <Input
                  label="Location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter city/location"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Blood Group Required"
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleInputChange}
                  required
                  options={[
                    { value: '', label: 'Select blood group' },
                    ...bloodGroups.map(group => ({ value: group, label: group }))
                  ]}
                />
                
                <Select
                  label="Urgency Level"
                  name="urgency"
                  value={formData.urgency}
                  onChange={handleInputChange}
                  required
                  options={urgencyLevels}
                />
              </div>

              <Textarea
                label="Additional Information"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleInputChange}
                placeholder="Any additional details about the request..."
                rows={3}
              />

              <div className="flex justify-end space-x-3">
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
                  disabled={submitting}
                >
                  Submit Request
                </Button>
              </div>
            </form>
          </Card.Body>
        </Card>
      )}

      {/* Blood Requests List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Recent Blood Requests</h2>
        
        {requests.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {requests.map((request) => (
              <Card key={request.id} className="hover:shadow-lg transition-shadow duration-200">
                <Card.Header>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center">
                      <FaHeartbeat className="h-6 w-6 text-red-600 mr-3" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {request.patientName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Requested by {request.userName}
                        </p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full flex items-center ${getUrgencyColor(request.urgency)}`}>
                      {getUrgencyIcon(request.urgency)}
                      <span className="ml-1">{request.urgency}</span>
                    </span>
                  </div>
                </Card.Header>
                
                <Card.Body>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <FaHospital className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{request.hospital}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <FaMapMarkerAlt className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{request.location}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <FaPhone className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{request.contactNumber}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <FaUser className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">Blood Group: {request.bloodGroup}</span>
                    </div>
                    
                    {request.additionalInfo && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700">{request.additionalInfo}</p>
                      </div>
                    )}
                    
                    <div className="text-xs text-gray-500">
                      Posted {new Date(request.createdAt).toLocaleString()}
                    </div>
                  </div>
                </Card.Body>
                
                <Card.Footer>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleCallRequester(request.contactNumber)}
                    className="w-full"
                  >
                    <FaPhone className="h-4 w-4 mr-2" />
                    Contact Requester
                  </Button>
                </Card.Footer>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <Card.Body>
              <div className="text-center py-8">
                <FaHeartbeat className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No blood requests found</h3>
                <p className="text-gray-600">
                  Be the first to submit a blood request or check back later
                </p>
              </div>
            </Card.Body>
          </Card>
        )}
      </div>
    </div>
  );
};

export default BloodRequests;


