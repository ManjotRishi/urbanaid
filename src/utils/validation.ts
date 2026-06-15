import {ServiceFormErrors, ServiceFormValues} from '../types';

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function createInitialServiceFormValues(): ServiceFormValues {
  return {
    fullName: '',
    serviceCategory: '',
    city: '',
    area: '',
    mobileNumber: '',
    shortDescription: '',
    whatsappNumber: '',
    email: '',
    available247: false,
    isEmergency: false,
    experience: '',
    priceStartingFrom: '',
    address: '',
  };
}

export function validateServiceForm(values: ServiceFormValues) {
  const errors: ServiceFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }

  if (!values.serviceCategory.trim()) {
    errors.serviceCategory = 'Please choose a service category.';
  }

  if (!values.city.trim()) {
    errors.city = 'Please choose a city.';
  }

  if (!values.area.trim()) {
    errors.area = 'Area is required.';
  }

  if (!values.mobileNumber.trim()) {
    errors.mobileNumber = 'Mobile number is required.';
  } else if (!isValidPhone(values.mobileNumber)) {
    errors.mobileNumber = 'Enter a valid mobile number.';
  }

  if (!values.shortDescription.trim()) {
    errors.shortDescription = 'Short description is required.';
  }

  if (values.whatsappNumber.trim() && !isValidPhone(values.whatsappNumber)) {
    errors.whatsappNumber = 'Enter a valid WhatsApp number.';
  }

  if (values.email.trim() && !isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  return errors;
}
