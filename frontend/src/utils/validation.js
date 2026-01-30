export const validateEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone);
};

export const validateZipCode = (zipCode) => {
  const zipRegex = /^[0-9]{5,6}$/;
  return zipRegex.test(zipCode);
};

export const validateName = (name) => {
  return name.trim().length >= 1 && name.trim().length <= 50;
};

export const validateAddress = (address) => {
  return address.trim().length >= 5 && address.trim().length <= 200;
};

export const validateCity = (city) => {
  return city.trim().length >= 2 && city.trim().length <= 50;
};

export const validateState = (state) => {
  return state.trim().length >= 2 && state.trim().length <= 50;
};

export const validateCountry = (country) => {
  return country.trim().length >= 2 && country.trim().length <= 50;
};

export const validateDateOfBirth = (dob) => {
  if (!dob) return false;
  const date = new Date(dob);
  const today = new Date();
  const age = today.getFullYear() - date.getFullYear();
  return age >= 0 && age <= 150;
};

export const validateForm = (formData) => {
  const errors = {};

  // First Name validation
  if (!formData.firstName || !formData.firstName.trim()) {
    errors.firstName = 'First name is required';
  } else if (!validateName(formData.firstName)) {
    errors.firstName = 'First name must be between 2 and 50 characters';
  }

  // Last Name validation
  if (!formData.lastName || !formData.lastName.trim()) {
    errors.lastName = 'Last name is required';
  } else if (!validateName(formData.lastName)) {
    errors.lastName = 'Last name must be between 1 and 50 characters';
  }

  // Email validation
  if (!formData.email || !formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Phone validation
  if (!formData.phone || !formData.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!validatePhone(formData.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number';
  }

  // Address validation
  if (!formData.address || !formData.address.trim()) {
    errors.address = 'Address is required';
  } else if (!validateAddress(formData.address)) {
    errors.address = 'Address must be between 5 and 200 characters';
  }

  // City validation
  if (!formData.city || !formData.city.trim()) {
    errors.city = 'City is required';
  } else if (!validateCity(formData.city)) {
    errors.city = 'City must be between 2 and 50 characters';
  }

  // State validation
  if (!formData.state || !formData.state.trim()) {
    errors.state = 'State is required';
  } else if (!validateState(formData.state)) {
    errors.state = 'State must be between 2 and 50 characters';
  }

  // Zip Code validation
  if (!formData.zipCode || !formData.zipCode.trim()) {
    errors.zipCode = 'Zip code is required';
  } else if (!validateZipCode(formData.zipCode)) {
    errors.zipCode = 'Please enter a valid 5-6 digit zip code';
  }

  // Country validation
  if (!formData.country || !formData.country.trim()) {
    errors.country = 'Country is required';
  } else if (!validateCountry(formData.country)) {
    errors.country = 'Country must be between 2 and 50 characters';
  }

  // Date of Birth validation
  if (!formData.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required';
  } else if (!validateDateOfBirth(formData.dateOfBirth)) {
    errors.dateOfBirth = 'Please enter a valid date of birth';
  }

  // Gender validation
  if (!formData.gender) {
    errors.gender = 'Gender is required';
  }

  return errors;
};
