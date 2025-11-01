/**
 * Demo Data Service
 * 
 * This file provides mock data for demo mode when Firebase is not configured.
 * It simulates the behavior of Firebase services with local data.
 */

// Demo blood banks data
export const demoBloodBanks = [
  {
    id: '1',
    name: 'City General Hospital Blood Bank',
    location: '123 Main Street, Downtown',
    city: 'New York',
    phone: '+1 (555) 123-4567',
    email: 'bloodbank@citygeneral.com',
    hours: '24/7 Emergency Service',
    services: ['Whole Blood', 'Platelets', 'Plasma', 'Emergency Service'],
    bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    rating: 4.8,
    distance: '2.5 km',
    isVerified: true,
    image: '/api/placeholder/300/200'
  },
  {
    id: '2',
    name: 'Regional Medical Center',
    location: '456 Oak Avenue, Midtown',
    city: 'New York',
    phone: '+1 (555) 234-5678',
    email: 'blood@regionalmed.com',
    hours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-3PM',
    services: ['Whole Blood', 'Platelets', 'Plasma'],
    bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    rating: 4.6,
    distance: '5.2 km',
    isVerified: true,
    image: '/api/placeholder/300/200'
  },
  {
    id: '3',
    name: 'Community Health Center',
    location: '789 Pine Street, Uptown',
    city: 'New York',
    phone: '+1 (555) 345-6789',
    email: 'blood@communityhealth.com',
    hours: 'Mon-Thu: 9AM-5PM',
    services: ['Whole Blood', 'Emergency Service'],
    bloodTypes: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-'],
    rating: 4.4,
    distance: '8.1 km',
    isVerified: true,
    image: '/api/placeholder/300/200'
  }
];

// Demo blood requests data
export const demoBloodRequests = [
  {
    id: '1',
    patientName: 'John Smith',
    bloodGroup: 'O+',
    urgency: 'urgent',
    location: 'City General Hospital',
    city: 'New York',
    phone: '+1 (555) 123-4567',
    description: 'Emergency surgery required. Need 2 units of O+ blood.',
    units: 2,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    status: 'active',
    contactPerson: 'Dr. Johnson',
    hospital: 'City General Hospital'
  },
  {
    id: '2',
    patientName: 'Sarah Johnson',
    bloodGroup: 'A-',
    urgency: 'medium',
    location: 'Regional Medical Center',
    city: 'New York',
    phone: '+1 (555) 234-5678',
    description: 'Scheduled surgery next week. Need 1 unit of A- blood.',
    units: 1,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    status: 'active',
    contactPerson: 'Nurse Williams',
    hospital: 'Regional Medical Center'
  },
  {
    id: '3',
    patientName: 'Mike Davis',
    bloodGroup: 'B+',
    urgency: 'low',
    location: 'Community Health Center',
    city: 'New York',
    phone: '+1 (555) 345-6789',
    description: 'Regular blood transfusion. Need 1 unit of B+ blood.',
    units: 1,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    status: 'active',
    contactPerson: 'Dr. Brown',
    hospital: 'Community Health Center'
  }
];

// Demo camps data
export const demoCamps = [
  {
    id: '1',
    name: 'Community Blood Drive',
    organization: 'Red Cross',
    location: 'Central Park',
    address: 'Central Park, New York, NY',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
    time: '09:00',
    duration: '8 hours',
    description: 'Join us for a community blood drive to help save lives. All blood types welcome.',
    contactPerson: 'Jane Smith',
    phone: '+1 (555) 123-4567',
    email: 'jane@redcross.org',
    maxDonors: 100,
    registeredDonors: 45,
    status: 'upcoming',
    requirements: ['Valid ID', 'Good health', 'Age 18-65'],
    benefits: ['Free health checkup', 'Refreshments', 'Certificate of appreciation']
  },
  {
    id: '2',
    name: 'Corporate Blood Drive',
    organization: 'TechCorp',
    location: 'TechCorp Headquarters',
    address: '100 Tech Street, New York, NY',
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days from now
    time: '10:00',
    duration: '6 hours',
    description: 'Corporate blood drive for employees and community members.',
    contactPerson: 'Bob Johnson',
    phone: '+1 (555) 234-5678',
    email: 'bob@techcorp.com',
    maxDonors: 50,
    registeredDonors: 23,
    status: 'upcoming',
    requirements: ['Valid ID', 'Good health', 'Age 18-65'],
    benefits: ['Free health checkup', 'Lunch provided', 'Company merchandise']
  },
  {
    id: '3',
    name: 'University Blood Drive',
    organization: 'NYU Medical Center',
    location: 'NYU Campus',
    address: 'NYU Campus, New York, NY',
    date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(), // 21 days from now
    time: '11:00',
    duration: '7 hours',
    description: 'University blood drive for students, faculty, and community.',
    contactPerson: 'Dr. Sarah Wilson',
    phone: '+1 (555) 345-6789',
    email: 'sarah@nyu.edu',
    maxDonors: 75,
    registeredDonors: 12,
    status: 'upcoming',
    requirements: ['Valid ID', 'Good health', 'Age 18-65'],
    benefits: ['Free health checkup', 'Campus dining voucher', 'Academic credit']
  }
];

// Demo emergency contacts
export const demoEmergencyContacts = [
  {
    id: '1',
    name: 'Emergency Blood Bank',
    phone: '+1 (555) 911-0001',
    type: 'emergency',
    description: '24/7 emergency blood service'
  },
  {
    id: '2',
    name: 'Red Cross Emergency',
    phone: '+1 (555) 911-0002',
    type: 'emergency',
    description: 'Red Cross emergency blood coordination'
  },
  {
    id: '3',
    name: 'Hospital Emergency',
    phone: '+1 (555) 911-0003',
    type: 'emergency',
    description: 'Hospital emergency blood services'
  }
];

// Demo notifications
export const demoNotifications = [
  {
    id: '1',
    title: 'Blood Request Near You',
    message: 'A patient needs O+ blood at City General Hospital, 2.5 km away.',
    type: 'blood_request',
    isRead: false,
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 minutes ago
    actionUrl: '/blood-requests'
  },
  {
    id: '2',
    title: 'Blood Drive Reminder',
    message: 'Community Blood Drive at Central Park starts in 2 days.',
    type: 'camp_reminder',
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    actionUrl: '/camps'
  },
  {
    id: '3',
    title: 'Thank You!',
    message: 'Your blood donation helped save 3 lives. Thank you for your contribution!',
    type: 'thank_you',
    isRead: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    actionUrl: '/profile'
  }
];

// Demo user statistics
export const demoUserStats = {
  totalDonations: 5,
  livesSaved: 15,
  lastDonation: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
  nextEligibleDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
  bloodGroup: 'O+',
  donorLevel: 'Regular Donor',
  achievements: [
    'First Donation',
    'Regular Donor',
    'Life Saver'
  ]
};

// Helper functions for demo mode
export const getDemoBloodBanks = (filters = {}) => {
  let filtered = [...demoBloodBanks];
  
  if (filters.city) {
    filtered = filtered.filter(bank => 
      bank.city.toLowerCase().includes(filters.city.toLowerCase())
    );
  }
  
  if (filters.bloodType) {
    filtered = filtered.filter(bank => 
      bank.bloodTypes.includes(filters.bloodType)
    );
  }
  
  if (filters.search) {
    filtered = filtered.filter(bank => 
      bank.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      bank.location.toLowerCase().includes(filters.search.toLowerCase())
    );
  }
  
  return filtered;
};

export const getDemoBloodRequests = (filters = {}) => {
  let filtered = [...demoBloodRequests];
  
  if (filters.bloodGroup) {
    filtered = filtered.filter(request => 
      request.bloodGroup === filters.bloodGroup
    );
  }
  
  if (filters.urgency) {
    filtered = filtered.filter(request => 
      request.urgency === filters.urgency
    );
  }
  
  if (filters.city) {
    filtered = filtered.filter(request => 
      request.city.toLowerCase().includes(filters.city.toLowerCase())
    );
  }
  
  return filtered;
};

export const getDemoCamps = (filters = {}) => {
  let filtered = [...demoCamps];
  
  if (filters.status) {
    filtered = filtered.filter(camp => 
      camp.status === filters.status
    );
  }
  
  if (filters.search) {
    filtered = filtered.filter(camp => 
      camp.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      camp.organization.toLowerCase().includes(filters.search.toLowerCase())
    );
  }
  
  return filtered;
};

export const getDemoNotifications = () => {
  return [...demoNotifications];
};

export const getDemoUserStats = () => {
  return { ...demoUserStats };
};

