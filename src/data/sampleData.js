// Sample data for Firestore collections
// This file contains example data structures for the Blood Bank application

// Sample Blood Banks Data
export const sampleBloodBanks = [
  {
    name: "City General Hospital Blood Bank",
    type: "Hospital Blood Bank",
    address: "123 Medical Center Drive",
    city: "New York",
    state: "NY",
    phoneNumber: "+1-555-0101",
    hours: "24/7 Emergency Service",
    status: "Open",
    availableBloodGroups: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    coordinates: {
      latitude: 40.7128,
      longitude: -74.0060
    }
  },
  {
    name: "Red Cross Blood Center",
    type: "Blood Center",
    address: "456 Health Plaza",
    city: "Los Angeles",
    state: "CA",
    phoneNumber: "+1-555-0102",
    hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM",
    status: "Open",
    availableBloodGroups: ["A+", "B+", "AB+", "O+"],
    coordinates: {
      latitude: 34.0522,
      longitude: -118.2437
    }
  },
  {
    name: "Community Blood Services",
    type: "Community Center",
    address: "789 Community Street",
    city: "Chicago",
    state: "IL",
    phoneNumber: "+1-555-0103",
    hours: "Mon-Sun: 7AM-9PM",
    status: "Open",
    availableBloodGroups: ["A-", "B-", "AB-", "O-"],
    coordinates: {
      latitude: 41.8781,
      longitude: -87.6298
    }
  },
  {
    name: "University Medical Center",
    type: "Hospital Blood Bank",
    address: "321 Campus Drive",
    city: "Boston",
    state: "MA",
    phoneNumber: "+1-555-0104",
    hours: "24/7 Emergency Service",
    status: "Open",
    availableBloodGroups: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    coordinates: {
      latitude: 42.3601,
      longitude: -71.0589
    }
  },
  {
    name: "Regional Blood Bank",
    type: "Regional Center",
    address: "654 Regional Highway",
    city: "Houston",
    state: "TX",
    phoneNumber: "+1-555-0105",
    hours: "Mon-Fri: 6AM-8PM, Sat-Sun: 8AM-6PM",
    status: "Open",
    availableBloodGroups: ["A+", "B+", "O+", "O-"],
    coordinates: {
      latitude: 29.7604,
      longitude: -95.3698
    }
  }
];

// Sample Blood Requests Data
export const sampleBloodRequests = [
  {
    patientName: "John Smith",
    hospital: "City General Hospital",
    contactNumber: "+1-555-1001",
    bloodGroup: "O+",
    urgency: "High",
    additionalInfo: "Emergency surgery required. Patient in critical condition.",
    location: "New York, NY",
    userName: "Jane Smith",
    userEmail: "jane.smith@email.com",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    status: "Active",
    responses: []
  },
  {
    patientName: "Maria Garcia",
    hospital: "Regional Medical Center",
    contactNumber: "+1-555-1002",
    bloodGroup: "A-",
    urgency: "Medium",
    additionalInfo: "Scheduled surgery tomorrow morning.",
    location: "Los Angeles, CA",
    userName: "Carlos Garcia",
    userEmail: "carlos.garcia@email.com",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    status: "Active",
    responses: []
  },
  {
    patientName: "Robert Johnson",
    hospital: "University Hospital",
    contactNumber: "+1-555-1003",
    bloodGroup: "B+",
    urgency: "Low",
    additionalInfo: "Regular blood transfusion needed.",
    location: "Chicago, IL",
    userName: "Sarah Johnson",
    userEmail: "sarah.johnson@email.com",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    status: "Active",
    responses: []
  }
];

// Sample Camps Data
export const sampleCamps = [
  {
    name: "Spring Blood Drive 2024",
    organizer: "Red Cross",
    location: "Central Park Community Center",
    date: "2024-04-15",
    time: "09:00",
    description: "Join us for our annual spring blood drive. Free health checkup and refreshments provided.",
    contactNumber: "+1-555-2001",
    maxParticipants: 50,
    registeredCount: 23,
    status: "Active",
    createdBy: "admin",
    createdAt: new Date().toISOString()
  },
  {
    name: "Corporate Blood Donation Camp",
    organizer: "TechCorp Inc.",
    location: "TechCorp Headquarters",
    date: "2024-04-20",
    time: "10:00",
    description: "Employee blood donation drive. All employees and their families are welcome.",
    contactNumber: "+1-555-2002",
    maxParticipants: 30,
    registeredCount: 15,
    status: "Active",
    createdBy: "admin",
    createdAt: new Date().toISOString()
  },
  {
    name: "University Blood Drive",
    organizer: "State University",
    location: "Student Union Building",
    date: "2024-04-25",
    time: "08:00",
    description: "Student-led blood donation initiative. Help save lives while earning community service hours.",
    contactNumber: "+1-555-2003",
    maxParticipants: 75,
    registeredCount: 42,
    status: "Active",
    createdBy: "admin",
    createdAt: new Date().toISOString()
  }
];

// Sample Notifications Data
export const sampleNotifications = [
  {
    userId: "user123",
    message: "Your blood request has been fulfilled. Thank you for using our service!",
    type: "success",
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    read: false
  },
  {
    userId: "user123",
    message: "New blood donation camp available in your area: Spring Blood Drive 2024",
    type: "info",
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
    read: false
  },
  {
    userId: "user123",
    message: "Emergency blood request in your area: O+ blood needed urgently",
    type: "urgent",
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
    read: true
  }
];

// Helper function to add sample data to Firestore
export const addSampleDataToFirestore = async (db) => {
  const { collection, addDoc } = await import('firebase/firestore');
  
  try {
    // Add sample blood banks
    for (const bank of sampleBloodBanks) {
      await addDoc(collection(db, 'bloodBanks'), bank);
    }
    
    // Add sample blood requests
    for (const request of sampleBloodRequests) {
      await addDoc(collection(db, 'bloodRequests'), request);
    }
    
    // Add sample camps
    for (const camp of sampleCamps) {
      await addDoc(collection(db, 'camps'), camp);
    }
    
    // Add sample notifications
    for (const notification of sampleNotifications) {
      await addDoc(collection(db, 'notifications'), notification);
    }
    
    console.log('Sample data added to Firestore successfully');
  } catch (error) {
    console.error('Error adding sample data to Firestore:', error);
  }
};


