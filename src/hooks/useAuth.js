/**
 * Custom Authentication Hook
 * 
 * This hook provides easy access to authentication state and methods.
 * It's a wrapper around the AuthContext for cleaner component code.
 */

import { useAuth } from '../context/AuthContext';

export const useAuthHook = () => {
  const auth = useAuth();
  
  return {
    // State
    user: auth.user,
    userProfile: auth.userProfile,
    loading: auth.loading,
    error: auth.error,
    
    // Methods
    signup: auth.signup,
    login: auth.login,
    logout: auth.logout,
    updateUserProfile: auth.updateUserProfile,
    
    // Computed properties
    isAuthenticated: !!auth.user,
    isAdmin: auth.userProfile?.role === 'admin',
    hasProfile: !!auth.userProfile
  };
};

