/**
 * Home Page Component
 * 
 * Main dashboard page for authenticated users.
 * Shows overview, quick actions, recent activity, and emergency contacts.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthHook } from '../../hooks/useAuth';
import { useBloodRequests, useCamps } from '../../hooks/useFirestore';
import Layout from '../../components/Layout/Layout';
import Card, { CardHeader, CardTitle, CardBody } from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import { ListSkeleton, ErrorState } from '../../components/UI/Loading';

const Home = () => {
  const { userProfile } = useAuthHook();
  const { bloodRequests, loading: requestsLoading } = useBloodRequests();
  const { camps, loading: campsLoading } = useCamps();

  // Emergency contacts
  const emergencyContacts = [
    { name: 'Emergency', number: '108', icon: '🚨' },
    { name: 'Blood Bank Helpline', number: '104', icon: '🩸' },
    { name: 'Medical Emergency', number: '102', icon: '🏥' }
  ];

  // Quick actions
  const quickActions = [
    { title: 'Request Blood', description: 'Post a blood request', link: '/blood-requests', icon: '🩸', color: 'red' },
    { title: 'Find Blood Banks', description: 'Locate nearby blood banks', link: '/blood-banks', icon: '🏥', color: 'blue' },
    { title: 'Join Camps', description: 'Participate in donation camps', link: '/camps', icon: '📅', color: 'green' },
    { title: 'Update Profile', description: 'Manage your information', link: '/profile', icon: '👤', color: 'purple' }
  ];

  // Health tips
  const healthTips = [
    { tip: 'Stay hydrated before donating', icon: '💧' },
    { tip: 'Eat iron-rich foods', icon: '🥩' },
    { tip: 'Get adequate rest', icon: '😴' },
    { tip: 'Avoid alcohol 24 hours before', icon: '🚫' }
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {userProfile?.fullName || 'User'}! 👋
          </h1>
          <p className="text-gray-600">
            Ready to save lives today? Here's what's happening in your community.
          </p>
        </div>

        {/* Emergency Section */}
        <div className="mb-8">
          <Card className="bg-red-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-800 flex items-center">
                <span className="mr-2">🚨</span>
                Emergency Contacts
              </CardTitle>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-red-200">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{contact.icon}</span>
                      <div>
                        <div className="font-medium text-gray-900">{contact.name}</div>
                        <div className="text-sm text-gray-600">{contact.number}</div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="small"
                      onClick={() => window.open(`tel:${contact.number}`, '_self')}
                      className="border-red-300 text-red-600 hover:bg-red-50"
                    >
                      Call
                    </Button>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.link}>
                <Card className="hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer">
                  <CardBody className="text-center p-6">
                    <div className={`w-16 h-16 bg-${action.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <span className="text-2xl">{action.icon}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.title}</h3>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Blood Requests */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Blood Requests</h2>
            <Card>
              <CardBody>
                {requestsLoading ? (
                  <ListSkeleton count={3} />
                ) : bloodRequests.length > 0 ? (
                  <div className="space-y-4">
                    {bloodRequests.slice(0, 5).map((request) => (
                      <div key={request.id} className="border-l-4 border-red-500 pl-4 py-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-900">{request.patientName}</h4>
                            <p className="text-sm text-gray-600">
                              {request.bloodGroup} • {request.hospital}
                            </p>
                            <p className="text-xs text-gray-500">
                              {new Date(request.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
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
                  <div className="text-center py-8 text-gray-500">
                    <div className="text-4xl mb-2">🩸</div>
                    <p>No recent blood requests</p>
                  </div>
                )}
                <div className="mt-4 text-center">
                  <Link to="/blood-requests">
                    <Button variant="outline" size="small">
                      View All Requests
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Upcoming Camps */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Camps</h2>
            <Card>
              <CardBody>
                {campsLoading ? (
                  <ListSkeleton count={3} />
                ) : camps.length > 0 ? (
                  <div className="space-y-4">
                    {camps.slice(0, 5).map((camp) => (
                      <div key={camp.id} className="border-l-4 border-blue-500 pl-4 py-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-900">{camp.name}</h4>
                            <p className="text-sm text-gray-600">
                              {camp.location} • {camp.organizer}
                            </p>
                            <p className="text-xs text-gray-500">
                              {new Date(camp.date).toLocaleDateString()} at {camp.time}
                            </p>
                          </div>
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {camp.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <div className="text-4xl mb-2">📅</div>
                    <p>No upcoming camps</p>
                  </div>
                )}
                <div className="mt-4 text-center">
                  <Link to="/camps">
                    <Button variant="outline" size="small">
                      View All Camps
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>

        {/* Health Tips */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Health Tips for Donors</h2>
          <Card>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {healthTips.map((tip, index) => (
                  <div key={index} className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl mb-2">{tip.icon}</div>
                    <p className="text-sm text-gray-700">{tip.tip}</p>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Statistics */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <Card className="text-center p-6">
              <div className="text-3xl font-bold text-red-600 mb-2">3</div>
              <div className="text-sm text-gray-600">Blood Requests</div>
            </Card>
            <Card className="text-center p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
              <div className="text-sm text-gray-600">Camps Attended</div>
            </Card>
            <Card className="text-center p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">5</div>
              <div className="text-sm text-gray-600">Donations Made</div>
            </Card>
            <Card className="text-center p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">12</div>
              <div className="text-sm text-gray-600">Lives Saved</div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
