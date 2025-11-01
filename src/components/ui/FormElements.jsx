/**
 * Form Elements Components
 * 
 * Reusable form components including Input, Select, Textarea, and Label.
 * All components support validation states and consistent styling.
 */

import React from 'react';

// Label Component
export const Label = ({ children, htmlFor, required = false, className = '', ...props }) => (
  <label
    htmlFor={htmlFor}
    className={`block text-sm font-medium text-gray-700 mb-1 ${className}`}
    {...props}
  >
    {children}
    {required && <span className="text-red-500 ml-1">*</span>}
  </label>
);

// Input Component
export const Input = ({
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  onBlur,
  error = '',
  disabled = false,
  required = false,
  className = '',
  icon = null,
  iconPosition = 'left',
  ...props
}) => {
  const baseClasses = 'block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors duration-200';
  
  const errorClasses = error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300';
  
  const iconClasses = icon ? (iconPosition === 'left' ? 'pl-10' : 'pr-10') : '';
  
  const inputClasses = `${baseClasses} ${errorClasses} ${iconClasses} ${className}`;
  
  return (
    <div className="relative">
      {icon && iconPosition === 'left' && (
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="text-gray-400">{icon}</span>
        </div>
      )}
      
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        required={required}
        className={inputClasses}
        {...props}
      />
      
      {icon && iconPosition === 'right' && (
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <span className="text-gray-400">{icon}</span>
        </div>
      )}
      
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

// Select Component
export const Select = ({
  options = [],
  placeholder = 'Select an option',
  value = '',
  onChange,
  onBlur,
  error = '',
  disabled = false,
  required = false,
  className = '',
  ...props
}) => {
  const baseClasses = 'block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors duration-200';
  
  const errorClasses = error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300';
  
  const selectClasses = `${baseClasses} ${errorClasses} ${className}`;
  
  return (
    <div>
      <select
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        required={required}
        className={selectClasses}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

// Textarea Component
export const Textarea = ({
  placeholder = '',
  value = '',
  onChange,
  onBlur,
  error = '',
  disabled = false,
  required = false,
  rows = 3,
  className = '',
  ...props
}) => {
  const baseClasses = 'block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors duration-200 resize-vertical';
  
  const errorClasses = error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300';
  
  const textareaClasses = `${baseClasses} ${errorClasses} ${className}`;
  
  return (
    <div>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        required={required}
        rows={rows}
        className={textareaClasses}
        {...props}
      />
      
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

// Checkbox Component
export const Checkbox = ({
  label = '',
  checked = false,
  onChange,
  disabled = false,
  required = false,
  className = '',
  ...props
}) => {
  const baseClasses = 'h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed';
  
  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={baseClasses}
        {...props}
      />
      {label && (
        <label className="ml-2 block text-sm text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
    </div>
  );
};

// Radio Component
export const Radio = ({
  label = '',
  value = '',
  checked = false,
  onChange,
  disabled = false,
  required = false,
  className = '',
  ...props
}) => {
  const baseClasses = 'h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed';
  
  return (
    <div className="flex items-center">
      <input
        type="radio"
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={baseClasses}
        {...props}
      />
      {label && (
        <label className="ml-2 block text-sm text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
    </div>
  );
};

// Form Group Component
export const FormGroup = ({ children, className = '', ...props }) => (
  <div className={`mb-4 ${className}`} {...props}>
    {children}
  </div>
);

// Form Row Component (for side-by-side inputs)
export const FormRow = ({ children, className = '', ...props }) => (
  <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${className}`} {...props}>
    {children}
  </div>
);

// Error Message Component
export const ErrorMessage = ({ message, className = '', ...props }) => {
  if (!message) return null;
  
  return (
    <p className={`text-sm text-red-600 mt-1 ${className}`} {...props}>
      {message}
    </p>
  );
};

// Success Message Component
export const SuccessMessage = ({ message, className = '', ...props }) => {
  if (!message) return null;
  
  return (
    <p className={`text-sm text-green-600 mt-1 ${className}`} {...props}>
      {message}
    </p>
  );
};

