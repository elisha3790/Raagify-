import axios from 'axios';
import { Platform } from 'react-native';

// For local development on a physical device or emulator, 
// using localhost won't work on Android emulator, use 10.0.2.2.
// For physical devices, you must use your local network IP (e.g., 192.168.1.x)
const getBaseUrl = () => {
  if (__DEV__) {
    // If you are testing on a physical device, change this to your computer's IP address.
    // e.g., return 'http://192.168.100.3:8000/api/v1';
    
    // Default fallback for emulators
    if (Platform.OS === 'android') {
      return 'http://192.168.100.6:8000/api/v1';
    }
    return 'http://localhost:8000/api/v1';
  }
  // Production URL
  return 'https://api.raagify.com/api/v1';
};

export const api = axios.create({
  baseURL: getBaseUrl(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for unified error logging
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error?.response?.data || error.message);
    return Promise.reject(error);
  }
);
