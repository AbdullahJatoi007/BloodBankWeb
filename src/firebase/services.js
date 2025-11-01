/**
 * Firebase Services
 * 
 * This file contains all Firebase service functions for:
 * - User authentication (signup, login, logout)
 * - Firestore operations (CRUD operations)
 * - File storage operations
 * - Real-time data listeners
 */

import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile 
} from 'firebase/auth';

import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  onSnapshot 
} from 'firebase/firestore';

import { 
  ref, 
  uploadBytes, 
  getDownloadURL 
} from 'firebase/storage';

import { auth, db, storage } from './config';

// ==================== AUTHENTICATION SERVICES ====================

/**
 * Create a new user account
 * @param {Object} userData - User registration data
 * @returns {Promise<Object>} - Success/error result
 */
export const createUser = async (userData) => {
  try {
    const { email, password, fullName, location, phoneNumber, bloodGroup } = userData;
    
    // Create user account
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
    
    return { success: true, user: userProfile };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Sign in user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} - Success/error result
 */
export const signInUser = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Sign out current user
 * @returns {Promise<Object>} - Success/error result
 */
export const signOutUser = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Listen to authentication state changes
 * @param {Function} callback - Callback function for auth state changes
 * @returns {Function} - Unsubscribe function
 */
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// ==================== FIRESTORE SERVICES ====================

/**
 * Get user profile data
 * @param {string} uid - User ID
 * @returns {Promise<Object>} - User profile data
 */
export const getUserProfile = async (uid) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return { success: true, data: userDoc.data() };
    }
    return { success: false, error: 'User not found' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Update user profile
 * @param {string} uid - User ID
 * @param {Object} updates - Profile updates
 * @returns {Promise<Object>} - Success/error result
 */
export const updateUserProfile = async (uid, updates) => {
  try {
    await updateDoc(doc(db, 'users', uid), updates);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get all blood banks
 * @returns {Promise<Array>} - Array of blood banks
 */
export const getBloodBanks = async () => {
  try {
    const bloodBanksQuery = query(
      collection(db, 'bloodBanks'),
      orderBy('name')
    );
    const snapshot = await getDocs(bloodBanksQuery);
    const bloodBanks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: bloodBanks };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Create a new blood request
 * @param {Object} requestData - Blood request data
 * @returns {Promise<Object>} - Success/error result
 */
export const createBloodRequest = async (requestData) => {
  try {
    const docRef = await addDoc(collection(db, 'bloodRequests'), {
      ...requestData,
      createdAt: new Date().toISOString(),
      status: 'Active',
      responses: []
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get blood requests
 * @param {number} limitCount - Number of requests to fetch
 * @returns {Promise<Array>} - Array of blood requests
 */
export const getBloodRequests = async (limitCount = 20) => {
  try {
    const requestsQuery = query(
      collection(db, 'bloodRequests'),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(requestsQuery);
    const requests = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: requests };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get blood donation camps
 * @returns {Promise<Array>} - Array of camps
 */
export const getCamps = async () => {
  try {
    const campsQuery = query(
      collection(db, 'camps'),
      orderBy('date', 'asc')
    );
    const snapshot = await getDocs(campsQuery);
    const camps = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: camps };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Create a new camp
 * @param {Object} campData - Camp data
 * @returns {Promise<Object>} - Success/error result
 */
export const createCamp = async (campData) => {
  try {
    const docRef = await addDoc(collection(db, 'camps'), {
      ...campData,
      createdAt: new Date().toISOString(),
      status: 'Active',
      registeredCount: 0
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Register for a camp
 * @param {Object} registrationData - Registration data
 * @returns {Promise<Object>} - Success/error result
 */
export const registerForCamp = async (registrationData) => {
  try {
    const docRef = await addDoc(collection(db, 'campRegistrations'), {
      ...registrationData,
      registeredAt: new Date().toISOString(),
      status: 'Registered'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== STORAGE SERVICES ====================

/**
 * Upload profile picture
 * @param {File} file - Image file
 * @param {string} uid - User ID
 * @returns {Promise<Object>} - Success/error result with download URL
 */
export const uploadProfilePicture = async (file, uid) => {
  try {
    const storageRef = ref(storage, `profile-pictures/${uid}`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return { success: true, url: downloadURL };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== REAL-TIME LISTENERS ====================

/**
 * Listen to blood requests in real-time
 * @param {Function} callback - Callback function for updates
 * @returns {Function} - Unsubscribe function
 */
export const listenToBloodRequests = (callback) => {
  const q = query(
    collection(db, 'bloodRequests'),
    orderBy('createdAt', 'desc'),
    limit(20)
  );
  
  return onSnapshot(q, (snapshot) => {
    const requests = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(requests);
  });
};

/**
 * Listen to camps in real-time
 * @param {Function} callback - Callback function for updates
 * @returns {Function} - Unsubscribe function
 */
export const listenToCamps = (callback) => {
  const q = query(
    collection(db, 'camps'),
    orderBy('date', 'asc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const camps = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(camps);
  });
};

