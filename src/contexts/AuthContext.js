import { createContext, useContext, useReducer, useEffect } from 'react';
import { auth, db } from '../firebase/config';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import toast from 'react-hot-toast';

const AuthContext = createContext();

const initialState = {
  user: null,
  userProfile: null,
  loading: true,
  error: null
};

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

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        dispatch({ type: 'SET_USER', payload: user });
        // Fetch user profile from Firestore
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            dispatch({ type: 'SET_USER_PROFILE', payload: userDoc.data() });
          }
        } catch (error) {
          console.error('Error fetching user profile:', error);
        }
      } else {
        dispatch({ type: 'CLEAR_USER' });
      }
    });

    return () => unsubscribe();
  }, []);

  const signup = async (userData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const { email, password, fullName, location, phoneNumber, bloodGroup } = userData;
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update Firebase Auth profile
      await updateProfile(user, {
        displayName: fullName
      });

      // Create user profile in Firestore
      const userProfile = {
        uid: user.uid,
        email: user.email,
        fullName,
        location,
        phoneNumber,
        bloodGroup,
        createdAt: new Date().toISOString(),
        profilePicture: null
      };

      await setDoc(doc(db, 'users', user.uid), userProfile);
      dispatch({ type: 'SET_USER_PROFILE', payload: userProfile });
      
      toast.success('Account created successfully!');
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Failed to create account';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const login = async (email, password) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await signInWithEmailAndPassword(auth, email, password);
      toast.success('Logged in successfully!');
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Failed to login';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully!');
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Failed to logout';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const updateUserProfile = async (updates) => {
    try {
      const userRef = doc(db, 'users', state.user.uid);
      await setDoc(userRef, { ...state.userProfile, ...updates }, { merge: true });
      dispatch({ type: 'SET_USER_PROFILE', payload: { ...state.userProfile, ...updates } });
      toast.success('Profile updated successfully!');
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || 'Failed to update profile';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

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

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


