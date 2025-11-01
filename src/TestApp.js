import React from 'react';

// Simple test component to debug white screen issues
const TestApp = () => {
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f0f0f0', 
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#333', textAlign: 'center' }}>
        🩸 Blood Bank App - Test Mode
      </h1>
      <div style={{ 
        backgroundColor: 'white', 
        padding: '20px', 
        borderRadius: '8px',
        margin: '20px auto',
        maxWidth: '600px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#e53e3e' }}>✅ React is Working!</h2>
        <p>If you can see this, React is properly loaded and running.</p>
        
        <h3>Next Steps:</h3>
        <ol>
          <li>Make sure you have a <code>.env</code> file with Firebase configuration</li>
          <li>Check the browser console for any errors</li>
          <li>If everything looks good, switch back to the main App component</li>
        </ol>
        
        <div style={{ 
          backgroundColor: '#e53e3e', 
          color: 'white', 
          padding: '10px', 
          borderRadius: '4px',
          marginTop: '20px'
        }}>
          <strong>Important:</strong> This is a test component. To see the full app, 
          make sure your Firebase configuration is set up correctly in the .env file.
        </div>
      </div>
    </div>
  );
};

export default TestApp;


