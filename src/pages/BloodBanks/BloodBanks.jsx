/**
 * Blood Banks Page Component
 * 
 * Displays list of blood banks with search and filter functionality.
 * Includes contact information and directions for each blood bank.
 */

import React, { useState, useMemo } from 'react';
import { useBloodBanks } from '../../hooks/useFirestore';
import Layout from '../../components/Layout/Layout';
import Card, { CardHeader, CardTitle, CardBody } from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import { Input, Select } from '../../components/UI/FormElements';
import { getGoogleMapsUrl, getPhoneUrl } from '../../utils/helpers';
import { ListSkeleton, ErrorState, EmptyState, CardSkeleton } from '../../components/UI/Loading';

const BloodBanks = () => {
  const { bloodBanks, loading, error } = useBloodBanks();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [filterBloodType, setFilterBloodType] = useState('');

  // Get unique cities for filter
  const cities = useMemo(() => {
    const uniqueCities = [...new Set(bloodBanks.map(bank => bank.city))];
    return uniqueCities.sort();
  }, [bloodBanks]);

  // Filter blood banks based on search and filters
  const filteredBloodBanks = useMemo(() => {
    return bloodBanks.filter(bank => {
      const matchesSearch = bank.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           bank.address.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCity = !filterCity || bank.city === filterCity;
      const matchesBloodType = !filterBloodType || bank.availableBloodTypes?.includes(filterBloodType);
      
      return matchesSearch && matchesCity && matchesBloodType;
    });
  }, [bloodBanks, searchTerm, filterCity, filterBloodType]);

  // Blood type options
  const bloodTypeOptions = [
    { value: '', label: 'All Blood Types' },
    { value: 'A+', label: 'A+' },
    { value: 'A-', label: 'A-' },
    { value: 'B+', label: 'B+' },
    { value: 'B-', label: 'B-' },
    { value: 'AB+', label: 'AB+' },
    { value: 'AB-', label: 'AB-' },
    { value: 'O+', label: 'O+' },
    { value: 'O-', label: 'O-' }
  ];

  // City options
  const cityOptions = [
    { value: '', label: 'All Cities' },
    ...cities.map(city => ({ value: city, label: city }))
  ];

  if (loading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          </div>
          <Card className="mb-8 animate-pulse">
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="h-10 bg-gray-200 rounded"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            </CardBody>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <CardSkeleton key={i} />
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ErrorState 
            title="Error Loading Blood Banks"
            message={error}
            onRetry={() => window.location.reload()}
          />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Blood Banks</h1>
          <p className="text-gray-600">
            Find blood banks near you and check their availability
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Blood Banks
                </label>
                <Input
                  type="text"
                  placeholder="Search by name or address..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  icon="🔍"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filter by City
                </label>
                <Select
                  value={filterCity}
                  onChange={(e) => setFilterCity(e.target.value)}
                  options={cityOptions}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filter by Blood Type
                </label>
                <Select
                  value={filterBloodType}
                  onChange={(e) => setFilterBloodType(e.target.value)}
                  options={bloodTypeOptions}
                />
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredBloodBanks.length} of {bloodBanks.length} blood banks
          </p>
        </div>

        {/* Blood Banks Grid */}
        {filteredBloodBanks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBloodBanks.map((bank) => (
              <Card key={bank.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <span className="mr-2">🏥</span>
                      {bank.name}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      bank.status === 'Open' ? 'bg-green-100 text-green-800' :
                      bank.status === 'Limited' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {bank.status}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardBody>
                  <div className="space-y-3">
                    {/* Address */}
                    <div className="flex items-start">
                      <span className="mr-2 mt-1">📍</span>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{bank.address}</p>
                        <p className="text-sm text-gray-600">{bank.city}, {bank.state}</p>
                      </div>
                    </div>

                    {/* Contact */}
                    <div className="flex items-center">
                      <span className="mr-2">📞</span>
                      <span className="text-sm text-gray-900">{bank.phoneNumber}</span>
                    </div>

                    {/* Hours */}
                    <div className="flex items-start">
                      <span className="mr-2 mt-1">🕒</span>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Hours</p>
                        <p className="text-sm text-gray-600">{bank.hours}</p>
                      </div>
                    </div>

                    {/* Available Blood Types */}
                    {bank.availableBloodTypes && bank.availableBloodTypes.length > 0 && (
                      <div className="flex items-start">
                        <span className="mr-2 mt-1">🩸</span>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Available Blood Types</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {bank.availableBloodTypes.map((bloodType) => (
                              <span
                                key={bloodType}
                                className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full"
                              >
                                {bloodType}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex space-x-2 pt-4">
                      <Button
                        variant="outline"
                        size="small"
                        onClick={() => window.open(getPhoneUrl(bank.phoneNumber), '_self')}
                        className="flex-1"
                      >
                        📞 Call
                      </Button>
                      <Button
                        variant="outline"
                        size="small"
                        onClick={() => window.open(getGoogleMapsUrl(bank.address), '_blank')}
                        className="flex-1"
                      >
                        🗺️ Directions
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState 
            title="No Blood Banks Found"
            message="Try adjusting your search criteria or filters"
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setFilterCity('');
                  setFilterBloodType('');
                }}
              >
                Clear Filters
              </Button>
            }
          />
        )}

        {/* Emergency Notice */}
        <Card className="mt-8 bg-red-50 border-red-200">
          <CardBody>
            <div className="flex items-center">
              <span className="text-2xl mr-3">🚨</span>
              <div>
                <h3 className="text-lg font-semibold text-red-800">Emergency?</h3>
                <p className="text-red-700">
                  If you need blood urgently, call{' '}
                  <a href="tel:108" className="font-semibold underline">
                    108
                  </a>{' '}
                  or contact the nearest blood bank directly.
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </Layout>
  );
};

export default BloodBanks;
