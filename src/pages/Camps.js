import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase/config';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  where,
  doc,
  getDoc,
  setDoc
} from 'firebase/firestore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Input, Textarea, Select } from '../components/ui/FormElements';
import { 
  FaCalendarAlt, 
  FaMapMarkerAlt, 
  FaClock,
  FaUsers,
  FaPhone,
  FaPlus,
  FaCheckCircle,
  FaExclamationCircle,
  FaTint,
  FaUserCheck
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const Camps = () => {
  const { user, userProfile } = useAuth();
  const [camps, setCamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [registrations, setRegistrations] = useState([]);
  
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    date: '',
    time: '',
    description: '',
    contactNumber: '',
    organizer: '',
    maxParticipants: ''
  });

  useEffect(() => {
    const fetchCamps = async () => {
      try {
        const campsQuery = query(
          collection(db, 'camps'),
          orderBy('date', 'asc')
        );
        const snapshot = await getDocs(campsQuery);
        const campsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setCamps(campsData);
      } catch (error) {
        console.error('Error fetching camps:', error);
        toast.error('Failed to fetch camps');
      } finally {
        setLoading(false);
      }
    };

    const fetchRegistrations = async () => {
      if (user) {
        try {
          const registrationsQuery = query(
            collection(db, 'campRegistrations'),
            where('userId', '==', user.uid)
          );
          const snapshot = await getDocs(registrationsQuery);
          const registrationsData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          setRegistrations(registrationsData);
        } catch (error) {
          console.error('Error fetching registrations:', error);
        }
      }
    };

    fetchCamps();
    fetchRegistrations();
  }, [user]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please login to create a camp');
      return;
    }

    setSubmitting(true);
    
    try {
      const campData = {
        ...formData,
        createdBy: user.uid,
        createdAt: new Date().toISOString(),
        status: 'Active',
        registeredCount: 0
      };

      await addDoc(collection(db, 'camps'), campData);
      
      toast.success('Camp created successfully!');
      setFormData({
        name: '',
        location: '',
        date: '',
        time: '',
        description: '',
        contactNumber: '',
        organizer: '',
        maxParticipants: ''
      });
      setShowForm(false);
      
      // Refresh the camps list
      const campsQuery = query(
        collection(db, 'camps'),
        orderBy('date', 'asc')
      );
      const snapshot = await getDocs(campsQuery);
      const campsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCamps(campsData);
      
    } catch (error) {
      console.error('Error creating camp:', error);
      toast.error('Failed to create camp');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async (campId) => {
    if (!user) {
      toast.error('Please login to register for camps');
      return;
    }

    try {
      // Check if already registered
      const existingRegistration = registrations.find(reg => reg.campId === campId);
      if (existingRegistration) {
        toast.error('You are already registered for this camp');
        return;
      }

      const registrationData = {
        campId,
        userId: user.uid,
        userName: userProfile?.fullName || 'Anonymous',
        userEmail: user.email,
        userPhone: userProfile?.phoneNumber || '',
        userBloodGroup: userProfile?.bloodGroup || '',
        registeredAt: new Date().toISOString(),
        status: 'Registered'
      };

      await addDoc(collection(db, 'campRegistrations'), registrationData);
      
      toast.success('Successfully registered for the camp!');
      
      // Update local registrations
      setRegistrations([...registrations, { ...registrationData, id: 'temp' }]);
      
    } catch (error) {
      console.error('Error registering for camp:', error);
      toast.error('Failed to register for camp');
    }
  };

  const isRegistered = (campId) => {
    return registrations.some(reg => reg.campId === campId);
  };

  const isCampFull = (camp) => {
    return camp.maxParticipants && camp.registeredCount >= camp.maxParticipants;
  };

  const isCampPast = (campDate) => {
    return new Date(campDate) < new Date();
  };

  const getStatusColor = (camp) => {
    if (isCampPast(camp.date)) {
      return 'bg-gray-100 text-gray-800';
    }
    if (isCampFull(camp)) {
      return 'bg-red-100 text-red-800';
    }
    return 'bg-green-100 text-green-800';
  };

  const getStatusText = (camp) => {
    if (isCampPast(camp.date)) {
      return 'Completed';
    }
    if (isCampFull(camp)) {
      return 'Full';
    }
    return 'Open';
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
      <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Blood Donation Camps</h1>
        <p className="text-green-100">
          Join blood donation camps and make a difference in your community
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
          {showForm ? 'Cancel' : 'Create New Camp'}
        </Button>
      </div>

      {/* Create Camp Form */}
      {showForm && (
        <Card>
          <Card.Header>
            <h2 className="text-lg font-medium text-gray-900">Create Blood Donation Camp</h2>
          </Card.Header>
          <Card.Body>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Camp Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter camp name"
                />
                
                <Input
                  label="Organizer"
                  name="organizer"
                  value={formData.organizer}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter organizer name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter camp location"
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
                
                <Input
                  label="Time"
                  name="time"
                  type="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                />
                
                <Input
                  label="Max Participants"
                  name="maxParticipants"
                  type="number"
                  value={formData.maxParticipants}
                  onChange={handleInputChange}
                  placeholder="Optional"
                />
              </div>

              <Textarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter camp description..."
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
                  Create Camp
                </Button>
              </div>
            </form>
          </Card.Body>
        </Card>
      )}

      {/* Camps List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Upcoming Blood Donation Camps</h2>
        
        {camps.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {camps.map((camp) => (
              <Card key={camp.id} className="hover:shadow-lg transition-shadow duration-200">
                <Card.Header>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center">
                      <FaCalendarAlt className="h-6 w-6 text-green-600 mr-3" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{camp.name}</h3>
                        <p className="text-sm text-gray-600">by {camp.organizer}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(camp)}`}>
                      {getStatusText(camp)}
                    </span>
                  </div>
                </Card.Header>
                
                <Card.Body>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <FaMapMarkerAlt className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{camp.location}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <FaClock className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">
                        {new Date(camp.date).toLocaleDateString()} at {camp.time}
                      </span>
                    </div>
                    
                    <div className="flex items-center">
                      <FaPhone className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{camp.contactNumber}</span>
                    </div>
                    
                    {camp.maxParticipants && (
                      <div className="flex items-center">
                        <FaUsers className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">
                          {camp.registeredCount || 0} / {camp.maxParticipants} participants
                        </span>
                      </div>
                    )}
                    
                    {camp.description && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700">{camp.description}</p>
                      </div>
                    )}
                  </div>
                </Card.Body>
                
                <Card.Footer>
                  {isCampPast(camp.date) ? (
                    <div className="flex items-center justify-center text-gray-500">
                      <FaCheckCircle className="h-4 w-4 mr-2" />
                      <span className="text-sm">Camp Completed</span>
                    </div>
                  ) : isCampFull(camp) ? (
                    <div className="flex items-center justify-center text-red-600">
                      <FaExclamationCircle className="h-4 w-4 mr-2" />
                      <span className="text-sm">Camp is Full</span>
                    </div>
                  ) : isRegistered(camp.id) ? (
                    <div className="flex items-center justify-center text-green-600">
                      <FaUserCheck className="h-4 w-4 mr-2" />
                      <span className="text-sm">You are Registered</span>
                    </div>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleRegister(camp.id)}
                      className="w-full"
                    >
                      <FaTint className="h-4 w-4 mr-2" />
                      Register for Camp
                    </Button>
                  )}
                </Card.Footer>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <Card.Body>
              <div className="text-center py-8">
                <FaCalendarAlt className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No camps scheduled</h3>
                <p className="text-gray-600">
                  Be the first to create a blood donation camp
                </p>
              </div>
            </Card.Body>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Camps;


