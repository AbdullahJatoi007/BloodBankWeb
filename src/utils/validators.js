/**
 * Form Validation Utilities
 * 
 * This file contains validation functions for forms throughout the application.
 * It provides consistent validation logic and error messages.
 */

import { VALIDATION_RULES } from './constants';

// ==================== BASIC VALIDATORS ====================

/**
 * Validate required field
 * @param {any} value - Value to validate
 * @param {string} fieldName - Name of the field
 * @returns {Object} - Validation result
 */
export const validateRequired = (value, fieldName = 'Field') => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return {
      isValid: false,
      error: `${fieldName} is required`
    };
  }
  return { isValid: true };
};

/**
 * Validate email field
 * @param {string} email - Email to validate
 * @returns {Object} - Validation result
 */
export const validateEmail = (email) => {
  const required = validateRequired(email, 'Email');
  if (!required.isValid) return required;

  if (!VALIDATION_RULES.email.pattern.test(email)) {
    return {
      isValid: false,
      error: VALIDATION_RULES.email.message
    };
  }
  return { isValid: true };
};

/**
 * Validate password field
 * @param {string} password - Password to validate
 * @returns {Object} - Validation result
 */
export const validatePassword = (password) => {
  const required = validateRequired(password, 'Password');
  if (!required.isValid) return required;

  if (password.length < VALIDATION_RULES.password.minLength) {
    return {
      isValid: false,
      error: VALIDATION_RULES.password.message
    };
  }
  return { isValid: true };
};

/**
 * Validate phone number
 * @param {string} phone - Phone to validate
 * @returns {Object} - Validation result
 */
export const validatePhone = (phone) => {
  const required = validateRequired(phone, 'Phone number');
  if (!required.isValid) return required;

  if (!VALIDATION_RULES.phone.pattern.test(phone)) {
    return {
      isValid: false,
      error: VALIDATION_RULES.phone.message
    };
  }
  return { isValid: true };
};

/**
 * Validate name field
 * @param {string} name - Name to validate
 * @returns {Object} - Validation result
 */
export const validateName = (name) => {
  const required = validateRequired(name, 'Name');
  if (!required.isValid) return required;

  if (name.length < VALIDATION_RULES.name.minLength) {
    return {
      isValid: false,
      error: VALIDATION_RULES.name.message
    };
  }
  return { isValid: true };
};

// ==================== COMPLEX VALIDATORS ====================

/**
 * Validate password confirmation
 * @param {string} password - Original password
 * @param {string} confirmPassword - Confirmation password
 * @returns {Object} - Validation result
 */
export const validatePasswordConfirmation = (password, confirmPassword) => {
  const required = validateRequired(confirmPassword, 'Password confirmation');
  if (!required.isValid) return required;

  if (password !== confirmPassword) {
    return {
      isValid: false,
      error: 'Passwords do not match'
    };
  }
  return { isValid: true };
};

/**
 * Validate blood group selection
 * @param {string} bloodGroup - Blood group to validate
 * @returns {Object} - Validation result
 */
export const validateBloodGroup = (bloodGroup) => {
  const required = validateRequired(bloodGroup, 'Blood group');
  if (!required.isValid) return required;

  const validGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  if (!validGroups.includes(bloodGroup)) {
    return {
      isValid: false,
      error: 'Please select a valid blood group'
    };
  }
  return { isValid: true };
};

/**
 * Validate urgency level
 * @param {string} urgency - Urgency level to validate
 * @returns {Object} - Validation result
 */
export const validateUrgency = (urgency) => {
  const required = validateRequired(urgency, 'Urgency level');
  if (!required.isValid) return required;

  const validLevels = ['Low', 'Medium', 'High'];
  if (!validLevels.includes(urgency)) {
    return {
      isValid: false,
      error: 'Please select a valid urgency level'
    };
  }
  return { isValid: true };
};

/**
 * Validate date field
 * @param {string} date - Date to validate
 * @param {boolean} futureOnly - Whether date should be in the future
 * @returns {Object} - Validation result
 */
export const validateDate = (date, futureOnly = false) => {
  const required = validateRequired(date, 'Date');
  if (!required.isValid) return required;

  const dateObj = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (isNaN(dateObj.getTime())) {
    return {
      isValid: false,
      error: 'Please enter a valid date'
    };
  }

  if (futureOnly && dateObj < today) {
    return {
      isValid: false,
      error: 'Date must be in the future'
    };
  }

  return { isValid: true };
};

/**
 * Validate time field
 * @param {string} time - Time to validate
 * @returns {Object} - Validation result
 */
export const validateTime = (time) => {
  const required = validateRequired(time, 'Time');
  if (!required.isValid) return required;

  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
  if (!timeRegex.test(time)) {
    return {
      isValid: false,
      error: 'Please enter a valid time (HH:MM format)'
    };
  }
  return { isValid: true };
};

/**
 * Validate file upload
 * @param {File} file - File to validate
 * @param {Array} allowedTypes - Allowed MIME types
 * @param {number} maxSize - Maximum file size in bytes
 * @returns {Object} - Validation result
 */
export const validateFile = (file, allowedTypes = [], maxSize = 5 * 1024 * 1024) => {
  if (!file) {
    return {
      isValid: false,
      error: 'Please select a file'
    };
  }

  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    return {
      isValid: false,
      error: `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`
    };
  }

  if (file.size > maxSize) {
    const maxSizeMB = maxSize / (1024 * 1024);
    return {
      isValid: false,
      error: `File size too large. Maximum size: ${maxSizeMB}MB`
    };
  }

  return { isValid: true };
};

// ==================== FORM VALIDATORS ====================

/**
 * Validate signup form
 * @param {Object} formData - Form data to validate
 * @returns {Object} - Validation result with errors
 */
export const validateSignupForm = (formData) => {
  const errors = {};

  // Validate each field
  const nameValidation = validateName(formData.fullName);
  if (!nameValidation.isValid) errors.fullName = nameValidation.error;

  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.isValid) errors.email = emailValidation.error;

  const phoneValidation = validatePhone(formData.phoneNumber);
  if (!phoneValidation.isValid) errors.phoneNumber = phoneValidation.error;

  const locationValidation = validateRequired(formData.location, 'Location');
  if (!locationValidation.isValid) errors.location = locationValidation.error;

  const bloodGroupValidation = validateBloodGroup(formData.bloodGroup);
  if (!bloodGroupValidation.isValid) errors.bloodGroup = bloodGroupValidation.error;

  const passwordValidation = validatePassword(formData.password);
  if (!passwordValidation.isValid) errors.password = passwordValidation.error;

  const confirmPasswordValidation = validatePasswordConfirmation(
    formData.password, 
    formData.confirmPassword
  );
  if (!confirmPasswordValidation.isValid) errors.confirmPassword = confirmPasswordValidation.error;

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate login form
 * @param {Object} formData - Form data to validate
 * @returns {Object} - Validation result with errors
 */
export const validateLoginForm = (formData) => {
  const errors = {};

  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.isValid) errors.email = emailValidation.error;

  const passwordValidation = validatePassword(formData.password);
  if (!passwordValidation.isValid) errors.password = passwordValidation.error;

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate blood request form
 * @param {Object} formData - Form data to validate
 * @returns {Object} - Validation result with errors
 */
export const validateBloodRequestForm = (formData) => {
  const errors = {};

  const nameValidation = validateName(formData.patientName);
  if (!nameValidation.isValid) errors.patientName = nameValidation.error;

  const hospitalValidation = validateRequired(formData.hospital, 'Hospital');
  if (!hospitalValidation.isValid) errors.hospital = hospitalValidation.error;

  const contactValidation = validatePhone(formData.contactNumber);
  if (!contactValidation.isValid) errors.contactNumber = contactValidation.error;

  const bloodGroupValidation = validateBloodGroup(formData.bloodGroup);
  if (!bloodGroupValidation.isValid) errors.bloodGroup = bloodGroupValidation.error;

  const urgencyValidation = validateUrgency(formData.urgency);
  if (!urgencyValidation.isValid) errors.urgency = urgencyValidation.error;

  const locationValidation = validateRequired(formData.location, 'Location');
  if (!locationValidation.isValid) errors.location = locationValidation.error;

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate camp form
 * @param {Object} formData - Form data to validate
 * @returns {Object} - Validation result with errors
 */
export const validateCampForm = (formData) => {
  const errors = {};

  const nameValidation = validateRequired(formData.name, 'Camp name');
  if (!nameValidation.isValid) errors.name = nameValidation.error;

  const organizerValidation = validateRequired(formData.organizer, 'Organizer');
  if (!organizerValidation.isValid) errors.organizer = organizerValidation.error;

  const locationValidation = validateRequired(formData.location, 'Location');
  if (!locationValidation.isValid) errors.location = locationValidation.error;

  const contactValidation = validatePhone(formData.contactNumber);
  if (!contactValidation.isValid) errors.contactNumber = contactValidation.error;

  const dateValidation = validateDate(formData.date, true);
  if (!dateValidation.isValid) errors.date = dateValidation.error;

  const timeValidation = validateTime(formData.time);
  if (!timeValidation.isValid) errors.time = timeValidation.error;

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// ==================== UTILITY FUNCTIONS ====================

/**
 * Get validation error message for a field
 * @param {Object} errors - Errors object
 * @param {string} fieldName - Field name
 * @returns {string|null} - Error message or null
 */
export const getFieldError = (errors, fieldName) => {
  return errors[fieldName] || null;
};

/**
 * Check if form has any errors
 * @param {Object} errors - Errors object
 * @returns {boolean} - True if has errors
 */
export const hasFormErrors = (errors) => {
  return Object.keys(errors).length > 0;
};

/**
 * Clear all form errors
 * @returns {Object} - Empty errors object
 */
export const clearFormErrors = () => {
  return {};
};

