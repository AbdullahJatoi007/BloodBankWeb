import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Input, Select } from '../components/ui/FormElements';
import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaClock, 
  FaSearch,
  FaFilter,
  FaTint,
  FaHospital
} from 'react-icons/fa';

const BloodBanks = () => {
  const [bloodBanks, setBloodBanks] = useState([]);
  const [filteredBanks, setFilteredBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('');
  const [cities, setCities] = useState([]);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  useEffect(() => {
    const fetchBloodBanks = async () => {
      try {
        const bloodBanksQuery = query(
          collection(db, 'bloodBanks'),
          orderBy('name')
        );
        const snapshot = await getDocs(bloodBanksQuery);
        const banksData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setBloodBanks(banksData);
        setFilteredBanks(banksData);
        
        // Extract unique cities
        const uniqueCities = [...new Set(banksData.map(bank => bank.city))];
        setCities(uniqueCities);
      } catch (error) {
        console.error('Error fetching blood banks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBloodBanks();
  }, []);

  useEffect(() => {
    let filtered = bloodBanks;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(bank =>
        bank.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bank.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by city
    if (selectedCity) {
      filtered = filtered.filter(bank => bank.city === selectedCity);
    }

    // Filter by blood group availability
    if (selectedBloodGroup) {
      filtered = filtered.filter(bank => 
        bank.availableBloodGroups && 
        bank.availableBloodGroups.includes(selectedBloodGroup)
      );
    }

    setFilteredBanks(filtered);
  }, [searchTerm, selectedCity, selectedBloodGroup, bloodBanks]);

  const handleCallBank = (phoneNumber) => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  const handleDirections = (address) => {
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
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
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Blood Banks Directory</h1>
        <p className="text-primary-100">
          Find blood banks near you and check blood availability
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <Card.Body>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name or address..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select
              label="Filter by City"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              options={[
                { value: '', label: 'All Cities' },
                ...cities.map(city => ({ value: city, label: city }))
              ]}
            />
            
            <Select
              label="Blood Group"
              value={selectedBloodGroup}
              onChange={(e) => setSelectedBloodGroup(e.target.value)}
              options={[
                { value: '', label: 'All Blood Groups' },
                ...bloodGroups.map(group => ({ value: group, label: group }))
              ]}
            />
          </div>
        </Card.Body>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Showing {filteredBanks.length} of {bloodBanks.length} blood banks
        </p>
        <div className="flex items-center text-sm text-gray-500">
          <FaFilter className="h-4 w-4 mr-1" />
          Filters Applied
        </div>
      </div>

      {/* Blood Banks List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBanks.map((bank) => (
          <Card key={bank.id} className="hover:shadow-lg transition-shadow duration-200">
            <Card.Header>
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <FaHospital className="h-6 w-6 text-primary-600 mr-3" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{bank.name}</h3>
                    <p className="text-sm text-gray-600">{bank.type || 'Blood Bank'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    bank.status === 'Open' ? 'bg-green-100 text-green-800' : 
                    bank.status === 'Closed' ? 'bg-red-100 text-red-800' : 
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {bank.status || 'Unknown'}
                  </span>
                </div>
              </div>
            </Card.Header>
            
            <Card.Body>
              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start">
                  <FaMapMarkerAlt className="h-4 w-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-900">{bank.address}</p>
                    <p className="text-sm text-gray-600">{bank.city}, {bank.state}</p>
                  </div>
                </div>

                {/* Contact */}
                <div className="flex items-center">
                  <FaPhone className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-900">{bank.phoneNumber}</span>
                </div>

                {/* Hours */}
                {bank.hours && (
                  <div className="flex items-center">
                    <FaClock className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-900">{bank.hours}</span>
                  </div>
                )}

                {/* Available Blood Groups */}
                {bank.availableBloodGroups && bank.availableBloodGroups.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-900 mb-2">Available Blood Groups:</p>
                    <div className="flex flex-wrap gap-1">
                      {bank.availableBloodGroups.map((group) => (
                        <span
                          key={group}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800"
                        >
                          <FaTint className="h-3 w-3 mr-1" />
                          {group}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Map Embed */}
                {bank.address && (
                  <div className="mt-4">
                    <iframe
                      src={`https://www.google.com/maps/embed/v1/place?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&q=${encodeURIComponent(bank.address)}`}
                      width="100%"
                      height="200"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map for ${bank.name}`}
                    ></iframe>
                  </div>
                )}
              </div>
            </Card.Body>
            
            <Card.Footer>
              <div className="flex space-x-3">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleCallBank(bank.phoneNumber)}
                  className="flex-1"
                >
                  <FaPhone className="h-4 w-4 mr-2" />
                  Call
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDirections(bank.address)}
                  className="flex-1"
                >
                  <FaMapMarkerAlt className="h-4 w-4 mr-2" />
                  Directions
                </Button>
              </div>
            </Card.Footer>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredBanks.length === 0 && (
        <Card>
          <Card.Body>
            <div className="text-center py-8">
              <FaHospital className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No blood banks found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search criteria or filters
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCity('');
                  setSelectedBloodGroup('');
                }}
              >
                Clear Filters
              </Button>
            </div>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default BloodBanks;


