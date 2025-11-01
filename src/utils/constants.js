/**
 * Application Constants
 * 
 * This file contains all the constant values used throughout the application.
 * It helps maintain consistency and makes it easy to update values globally.
 */

// Blood Groups
export const BLOOD_GROUPS = [
  'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'
];

// Urgency Levels
export const URGENCY_LEVELS = [
  { value: 'Low', label: 'Low - Can wait 24-48 hours', color: 'green' },
  { value: 'Medium', label: 'Medium - Needs within 12-24 hours', color: 'yellow' },
  { value: 'High', label: 'High - Emergency - Needs immediately', color: 'red' }
];

// Emergency Contacts
export const EMERGENCY_CONTACTS = [
  { name: 'Emergency', number: '108', icon: '🚨' },
  { name: 'Blood Bank Helpline', number: '104', icon: '🩸' },
  { name: 'Medical Emergency', number: '102', icon: '🏥' }
];

// Health Tips
export const HEALTH_TIPS = [
  {
    title: 'Stay Hydrated',
    description: 'Drink plenty of water before and after donation',
    icon: '💧'
  },
  {
    title: 'Eat Iron-Rich Foods',
    description: 'Include spinach, beans, and lean meats in your diet',
    icon: '🥩'
  },
  {
    title: 'Get Adequate Rest',
    description: 'Ensure 7-8 hours of sleep before donating',
    icon: '😴'
  }
];

// Donation Instructions
export const DONATION_INSTRUCTIONS = [
  'Bring a valid ID with photo',
  'Eat a healthy meal before donation',
  'Inform staff about any medications',
  'Stay hydrated throughout the process'
];

// Important Cautions
export const DONATION_CAUTIONS = [
  'Don\'t donate if you have a cold or flu',
  'Wait 56 days between donations',
  'Avoid heavy exercise after donation',
  'Inform staff of any health conditions'
];

// Benefits of Blood Donation
export const DONATION_BENEFITS = [
  'Reduces risk of heart disease',
  'Helps maintain healthy iron levels',
  'Free health checkup',
  'Saves lives in emergencies'
];

// App Configuration
export const APP_CONFIG = {
  name: 'Blood Bank',
  version: '1.0.0',
  description: 'A comprehensive Blood Bank web application',
  author: 'Blood Bank Team',
  supportEmail: 'support@bloodbank.com',
  website: 'https://bloodbank.com'
};

// API Endpoints (if using external APIs)
export const API_ENDPOINTS = {
  googleMaps: 'https://maps.googleapis.com/maps/api',
  emergencyServices: 'https://api.emergency-services.com'
};

// Storage Keys
export const STORAGE_KEYS = {
  userPreferences: 'bloodbank_user_preferences',
  lastLocation: 'bloodbank_last_location',
  notifications: 'bloodbank_notifications'
};

// Pagination
export const PAGINATION = {
  defaultPageSize: 10,
  maxPageSize: 50,
  defaultPage: 1
};

// Form Validation
export const VALIDATION_RULES = {
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address'
  },
  password: {
    required: true,
    minLength: 6,
    message: 'Password must be at least 6 characters long'
  },
  phone: {
    required: true,
    pattern: /^[\+]?[1-9][\d]{0,15}$/,
    message: 'Please enter a valid phone number'
  },
  name: {
    required: true,
    minLength: 2,
    message: 'Name must be at least 2 characters long'
  }
};

// UI Constants
export const UI_CONSTANTS = {
  animationDuration: 300,
  toastDuration: 4000,
  debounceDelay: 500,
  maxFileSize: 5 * 1024 * 1024, // 5MB
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
};

