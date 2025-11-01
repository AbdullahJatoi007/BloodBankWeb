/**
 * NotFound Page Component
 * 
 * 404 error page for invalid routes.
 * Provides navigation back to main pages.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import Card, { CardBody } from '../../components/UI/Card';
import Button from '../../components/UI/Button';

const NotFound = () => {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="text-9xl font-bold text-red-600 mb-4">404</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Page Not Found</h1>
            <p className="text-gray-600 mb-8">
              Sorry, we couldn't find the page you're looking for.
            </p>
          </div>

          <Card>
            <CardBody className="text-center space-y-4">
              <div className="text-6xl mb-4">🔍</div>
              <h2 className="text-xl font-semibold text-gray-900">What can you do?</h2>
              <p className="text-gray-600">
                The page you're looking for might have been moved, deleted, or doesn't exist.
              </p>
              
              <div className="space-y-3">
                <Link to="/" className="block">
                  <Button variant="primary" className="w-full">
                    🏠 Go to Home
                  </Button>
                </Link>
                
                <Link to="/blood-banks" className="block">
                  <Button variant="outline" className="w-full">
                    🏥 Find Blood Banks
                  </Button>
                </Link>
                
                <Link to="/blood-requests" className="block">
                  <Button variant="outline" className="w-full">
                    🩸 Blood Requests
                  </Button>
                </Link>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-2">Need help?</p>
                <a 
                  href="tel:108" 
                  className="text-red-600 hover:text-red-500 font-medium"
                >
                  🚨 Emergency: Call 108
                </a>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;

