/**
 * Main App Component
 * 
 * Root component that sets up the application with:
 * - Authentication context
 * - Routing
 * - Global error handling
 * - Toast notifications
 */

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';

// Import global styles
import './assets/styles/globals.css';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="App">
          {/* Main Application Routes */}
          <AppRoutes />
          
          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
