import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Simple components that don't require Firebase
const SimpleLogin = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xl">🩸</span>
          </div>
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
            Blood Bank App
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Welcome to the Blood Bank application
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Setup Required</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <p>✅ React application is running</p>
            <p>⚠️ Firebase configuration needed</p>
            <p>📝 Please check your .env file</p>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">To complete setup:</h4>
            <ol className="text-sm text-blue-800 space-y-1">
              <li>1. Create a Firebase project</li>
              <li>2. Enable Authentication, Firestore, Storage</li>
              <li>3. Copy config to .env file</li>
              <li>4. Restart the app</li>
            </ol>
          </div>
          
          <div className="mt-4 text-center">
            <button 
              onClick={() => window.open('https://console.firebase.google.com/', '_blank')}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
            >
              Open Firebase Console
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const SimpleSignup = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xl">🩸</span>
          </div>
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
            Sign Up
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Create your Blood Bank account
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-center">
            Please complete Firebase setup first to enable user registration.
          </p>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="App">
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
        
        <Routes>
          <Route path="/" element={<SimpleLogin />} />
          <Route path="/login" element={<SimpleLogin />} />
          <Route path="/signup" element={<SimpleSignup />} />
          <Route path="*" element={<SimpleLogin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


