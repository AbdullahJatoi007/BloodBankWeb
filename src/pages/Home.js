import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase/config';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { 
  FaBell, 
  FaHeartbeat, 
  FaExclamationTriangle, 
  FaPhone, 
  FaTint,
  FaPlus,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUserFriends,
  FaShieldAlt,
  FaLightbulb,
  FaHandsHelping
} from 'react-icons/fa';

const Home = () => {
  const { userProfile } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch recent notifications
        const notificationsQuery = query(
          collection(db, 'notifications'),
          orderBy('createdAt', 'desc'),
          limit(5)
        );
        const notificationsSnapshot = await getDocs(notificationsQuery);
        const notificationsData = notificationsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setNotifications(notificationsData);

        // Fetch recent blood requests
        const requestsQuery = query(
          collection(db, 'bloodRequests'),
          orderBy('createdAt', 'desc'),
          limit(3)
        );
        const requestsSnapshot = await getDocs(requestsQuery);
        const requestsData = requestsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setRecentRequests(requestsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const healthTips = [
    {
      title: "Stay Hydrated",
      description: "Drink plenty of water before and after donation",
      icon: FaTint
    },
    {
      title: "Eat Iron-Rich Foods",
      description: "Include spinach, beans, and lean meats in your diet",
      icon: FaHeartbeat
    },
    {
      title: "Get Adequate Rest",
      description: "Ensure 7-8 hours of sleep before donating",
      icon: FaShieldAlt
    }
  ];

  const donationInstructions = [
    "Bring a valid ID with photo",
    "Eat a healthy meal before donation",
    "Inform staff about any medications",
    "Stay hydrated throughout the process"
  ];

  const cautions = [
    "Don't donate if you have a cold or flu",
    "Wait 56 days between donations",
    "Avoid heavy exercise after donation",
    "Inform staff of any health conditions"
  ];

  const helplines = [
    { name: "Emergency", number: "108", icon: FaPhone },
    { name: "Blood Bank Helpline", number: "104", icon: FaPhone },
    { name: "Medical Emergency", number: "102", icon: FaPhone }
  ];

  const benefits = [
    "Reduces risk of heart disease",
    "Helps maintain healthy iron levels",
    "Free health checkup",
    "Saves lives in emergencies"
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {userProfile?.fullName || 'User'}!
        </h1>
        <p className="text-primary-100">
          Ready to make a difference? Your blood group is {userProfile?.bloodGroup || 'Not specified'}
        </p>
      </div>

      {/* Notifications Section */}
      <Card>
        <Card.Header>
          <div className="flex items-center">
            <FaBell className="h-5 w-5 text-primary-600 mr-2" />
            <h2 className="text-lg font-medium text-gray-900">Recent Notifications</h2>
          </div>
        </Card.Header>
        <Card.Body>
          {notifications.length > 0 ? (
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div key={notification.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0">
                    <FaBell className="h-4 w-4 text-primary-600 mt-1" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(notification.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No notifications yet</p>
          )}
        </Card.Body>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <Card.Header>
            <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
          </Card.Header>
          <Card.Body>
            <div className="space-y-3">
              <Link to="/blood-requests">
                <Button className="w-full" variant="primary">
                  <FaPlus className="h-4 w-4 mr-2" />
                  Request Blood
                </Button>
              </Link>
              <Link to="/blood-banks">
                <Button className="w-full" variant="outline">
                  <FaMapMarkerAlt className="h-4 w-4 mr-2" />
                  Find Blood Banks
                </Button>
              </Link>
              <Link to="/camps">
                <Button className="w-full" variant="outline">
                  <FaCalendarAlt className="h-4 w-4 mr-2" />
                  View Camps
                </Button>
              </Link>
            </div>
          </Card.Body>
        </Card>

        {/* Recent Blood Requests */}
        <Card>
          <Card.Header>
            <div className="flex items-center">
              <FaHeartbeat className="h-5 w-5 text-red-600 mr-2" />
              <h2 className="text-lg font-medium text-gray-900">Recent Blood Requests</h2>
            </div>
          </Card.Header>
          <Card.Body>
            {recentRequests.length > 0 ? (
              <div className="space-y-3">
                {recentRequests.map((request) => (
                  <div key={request.id} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{request.bloodGroup}</p>
                        <p className="text-sm text-gray-600">{request.hospital}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        request.urgency === 'High' ? 'bg-red-100 text-red-800' : 
                        request.urgency === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-green-100 text-green-800'
                      }`}>
                        {request.urgency}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No recent requests</p>
            )}
          </Card.Body>
        </Card>
      </div>

      {/* Health & Wellness */}
      <Card>
        <Card.Header>
          <div className="flex items-center">
            <FaShieldAlt className="h-5 w-5 text-green-600 mr-2" />
            <h2 className="text-lg font-medium text-gray-900">Health & Wellness Tips</h2>
          </div>
        </Card.Header>
        <Card.Body>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {healthTips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                  <Icon className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                  <h3 className="font-medium text-gray-900 mb-1">{tip.title}</h3>
                  <p className="text-sm text-gray-600">{tip.description}</p>
                </div>
              );
            })}
          </div>
        </Card.Body>
      </Card>

      {/* Blood Donation Instructions */}
      <Card>
        <Card.Header>
          <div className="flex items-center">
            <FaLightbulb className="h-5 w-5 text-yellow-600 mr-2" />
            <h2 className="text-lg font-medium text-gray-900">Blood Donation Instructions</h2>
          </div>
        </Card.Header>
        <Card.Body>
          <ul className="space-y-2">
            {donationInstructions.map((instruction, index) => (
              <li key={index} className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-gray-700">{instruction}</span>
              </li>
            ))}
          </ul>
        </Card.Body>
      </Card>

      {/* Cautions */}
      <Card>
        <Card.Header>
          <div className="flex items-center">
            <FaExclamationTriangle className="h-5 w-5 text-red-600 mr-2" />
            <h2 className="text-lg font-medium text-gray-900">Important Cautions</h2>
          </div>
        </Card.Header>
        <Card.Body>
          <ul className="space-y-2">
            {cautions.map((caution, index) => (
              <li key={index} className="flex items-start">
                <FaExclamationTriangle className="flex-shrink-0 h-4 w-4 text-red-500 mr-3 mt-1" />
                <span className="text-gray-700">{caution}</span>
              </li>
            ))}
          </ul>
        </Card.Body>
      </Card>

      {/* Helplines */}
      <Card>
        <Card.Header>
          <div className="flex items-center">
            <FaPhone className="h-5 w-5 text-blue-600 mr-2" />
            <h2 className="text-lg font-medium text-gray-900">Emergency Helplines</h2>
          </div>
        </Card.Header>
        <Card.Body>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {helplines.map((helpline, index) => {
              const Icon = helpline.icon;
              return (
                <div key={index} className="text-center p-4 bg-blue-50 rounded-lg">
                  <Icon className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-medium text-gray-900 mb-1">{helpline.name}</h3>
                  <a 
                    href={`tel:${helpline.number}`}
                    className="text-blue-600 font-medium hover:text-blue-700"
                  >
                    {helpline.number}
                  </a>
                </div>
              );
            })}
          </div>
        </Card.Body>
      </Card>

      {/* Benefits of Blood Donation */}
      <Card>
        <Card.Header>
          <div className="flex items-center">
            <FaHandsHelping className="h-5 w-5 text-green-600 mr-2" />
            <h2 className="text-lg font-medium text-gray-900">Benefits of Blood Donation</h2>
          </div>
        </Card.Header>
        <Card.Body>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center p-3 bg-green-50 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                  ✓
                </div>
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Home;


