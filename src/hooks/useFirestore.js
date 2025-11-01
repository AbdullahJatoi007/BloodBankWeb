/**
 * Custom Firestore Hook
 * 
 * This hook provides easy access to Firestore operations with loading states.
 * It handles common patterns like fetching data, creating documents, etc.
 */

import { useState, useEffect } from 'react';
import { 
  getBloodBanks, 
  getBloodRequests, 
  getCamps, 
  createBloodRequest, 
  createCamp,
  registerForCamp,
  listenToBloodRequests,
  listenToCamps
} from '../firebase/services';

// Hook for blood banks
export const useBloodBanks = () => {
  const [bloodBanks, setBloodBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBloodBanks = async () => {
      try {
        setLoading(true);
        const result = await getBloodBanks();
        if (result.success) {
          setBloodBanks(result.data);
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBloodBanks();
  }, []);

  return { bloodBanks, loading, error };
};

// Hook for blood requests
export const useBloodRequests = () => {
  const [bloodRequests, setBloodRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBloodRequests = async () => {
      try {
        setLoading(true);
        const result = await getBloodRequests();
        if (result.success) {
          setBloodRequests(result.data);
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBloodRequests();
  }, []);

  const createRequest = async (requestData) => {
    try {
      const result = await createBloodRequest(requestData);
      if (result.success) {
        // Refresh the list
        const refreshResult = await getBloodRequests();
        if (refreshResult.success) {
          setBloodRequests(refreshResult.data);
        }
        return { success: true, id: result.id };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  return { bloodRequests, loading, error, createRequest };
};

// Hook for camps
export const useCamps = () => {
  const [camps, setCamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCamps = async () => {
      try {
        setLoading(true);
        const result = await getCamps();
        if (result.success) {
          setCamps(result.data);
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCamps();
  }, []);

  const createCamp = async (campData) => {
    try {
      const result = await createCamp(campData);
      if (result.success) {
        // Refresh the list
        const refreshResult = await getCamps();
        if (refreshResult.success) {
          setCamps(refreshResult.data);
        }
        return { success: true, id: result.id };
      } else {
        return { success: false, error: result.error };
      }
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const registerCamp = async (registrationData) => {
    try {
      const result = await registerForCamp(registrationData);
      return result;
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  return { camps, loading, error, createCamp, registerCamp };
};

// Hook for real-time blood requests
export const useRealtimeBloodRequests = () => {
  const [bloodRequests, setBloodRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToBloodRequests((requests) => {
      setBloodRequests(requests);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { bloodRequests, loading };
};

// Hook for real-time camps
export const useRealtimeCamps = () => {
  const [camps, setCamps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToCamps((camps) => {
      setCamps(camps);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { camps, loading };
};

