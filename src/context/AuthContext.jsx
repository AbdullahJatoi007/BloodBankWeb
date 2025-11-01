/**
 * Authentication Context
 * 
 * This context provides authentication state and methods throughout the app.
 * It manages user login, logout, signup, and profile updates.
 */

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { isFirebaseConfigured } from '../firebase/config';
import toast from 'react-hot-toast';

// Import Firebase services conditionally
let onAuthStateChange, getUserProfile;
if (isFirebaseConfigured()) {
  const firebaseServices = require('../firebase/services');
  onAuthStateChange = firebaseServices.onAuthStateChange;
  getUserProfile = firebaseServices.getUserProfile;
}

// Create Auth Context
const AuthContext = createContext();

// Initial state
const initialState = {
  user: null,
  userProfile: null,
  loading: true,
  error: null
};

// Auth reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_USER':
      return { ...state, user: action.payload, loading: false, error: null };
    case 'SET_USER_PROFILE':
      return { ...state, userProfile: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_USER':
      return { ...state, user: null, userProfile: null, loading: false, error: null };
    default:
      return state;
  }
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    if (isFirebaseConfigured() && onAuthStateChange) {
      const unsubscribe = onAuthStateChange(async (user) => {
        if (user) {
          dispatch({ type: 'SET_USER', payload: user });
          
          // Fetch user profile from Firestore
          try {
            const result = await getUserProfile(user.uid);
            if (result.success) {
              dispatch({ type: 'SET_USER_PROFILE', payload: result.data });
            }
          } catch (error) {
            console.error('Error fetching user profile:', error);
          }
        } else {
          dispatch({ type: 'CLEAR_USER' });
        }
      });

      return () => unsubscribe();
    } else {
      // Demo mode - set loading to false
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  // Signup function
  const signup = async (userData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      if (isFirebaseConfigured()) {
        const { createUser } = await import('../firebase/services');
        const result = await createUser(userData);
        
        if (result.success) {
          dispatch({ type: 'SET_USER_PROFILE', payload: result.user });
          toast.success('Account created successfully!');
          return { success: true };
        } else {
          dispatch({ type: 'SET_ERROR', payload: result.error });
          toast.error(result.error);
          return { success: false, error: result.error };
        }
      } else {
        // Demo mode
        const demoUser = {
          uid: 'demo-user-' + Date.now(),
          email: userData.email,
          fullName: userData.fullName,
          location: userData.location,
          phoneNumber: userData.phoneNumber,
          bloodGroup: userData.bloodGroup,
          createdAt: new Date().toISOString()
        };
        
        dispatch({ type: 'SET_USER', payload: demoUser });
        dispatch({ type: 'SET_USER_PROFILE', payload: demoUser });
        toast.success('Demo account created! (Firebase not configured)');
        return { success: true };
      }
    } catch (error) {
      const errorMessage = error.message || 'Failed to create account';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Login function
  const login = async (email, password) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      if (isFirebaseConfigured()) {
        const { signInUser } = await import('../firebase/services');
        const result = await signInUser(email, password);
        
        if (result.success) {
          toast.success('Logged in successfully!');
          return { success: true };
        } else {
          dispatch({ type: 'SET_ERROR', payload: result.error });
          toast.error(result.error);
          return { success: false, error: result.error };
        }
      } else {
        // Demo mode
        const demoUser = {
          uid: 'demo-user-' + Date.now(),
          email: email,
          fullName: 'Demo User',
          location: 'Demo City',
          phoneNumber: '+1234567890',
          bloodGroup: 'O+',
          createdAt: new Date().toISOString()
        };
        
        dispatch({ type: 'SET_USER', payload: demoUser });
        dispatch({ type: 'SET_USER_PROFILE', payload: demoUser });
        toast.success('Demo login successful! (Firebase not configured)');
        return { success: true };
      }
    } catch (error) {
      const errorMessage = error.message || 'Failed to login';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      if (isFirebaseConfigured()) {
        const { signOutUser } = await import('../firebase/services');
        const result = await signOutUser();
        
        if (result.success) {
          toast.success('Logged out successfully!');
          return { success: true };
        } else {
          toast.error(result.error);
          return { success: false, error: result.error };
        }
      } else {
        // Demo mode
        dispatch({ type: 'CLEAR_USER' });
        toast.success('Demo logout successful!');
        return { success: true };
      }
    } catch (error) {
      const errorMessage = error.message || 'Failed to logout';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Update user profile
  const updateUserProfile = async (updates) => {
    try {
      const { updateUserProfile: updateProfile } = await import('../firebase/services');
      const result = await updateProfile(state.user.uid, updates);
      
      if (result.success) {
        dispatch({ type: 'SET_USER_PROFILE', payload: { ...state.userProfile, ...updates } });
        toast.success('Profile updated successfully!');
        return { success: true };
      } else {
        toast.error(result.error);
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = error.message || 'Failed to update profile';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Context value
  const value = {
    ...state,
    signup,
    login,
    logout,
    updateUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
