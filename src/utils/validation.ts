import { FormData, FormErrors } from '../types';

export const validateForm = (data: FormData): FormErrors => {
  const errors: FormErrors = {};

  if (!data.firstName.trim()) errors.firstName = 'First Name is required';
  if (!data.lastName.trim()) errors.lastName = 'Last Name is required';
  if (!data.username.trim()) errors.username = 'Username is required';
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(data.email)) {
    errors.email = 'Invalid email format';
  }

  if (!data.password) {
    errors.password = 'Password is required';
  } else if (data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  const phoneRegex = /^\d{10}$/;
  if (!data.phoneNo.trim()) {
    errors.phoneNo = 'Phone number is required';
  } else if (!phoneRegex.test(data.phoneNo)) {
    errors.phoneNo = 'Phone number must be 10 digits';
  }

  if (!data.country.trim()) errors.country = 'Country is required';
  if (!data.city.trim()) errors.city = 'City is required';

  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  if (!data.pan.trim()) {
    errors.pan = 'PAN is required';
  } else if (!panRegex.test(data.pan.toUpperCase())) {
    errors.pan = 'Invalid PAN format';
  }

  const aadhaarRegex = /^\d{12}$/;
  if (!data.aadhaar.trim()) {
    errors.aadhaar = 'Aadhaar is required';
  } else if (!aadhaarRegex.test(data.aadhaar)) {
    errors.aadhaar = 'Aadhaar must be 12 digits';
  }

  return errors;
};

export const hasErrors = (errors: FormErrors): boolean => {
  return Object.keys(errors).length > 0;
};
