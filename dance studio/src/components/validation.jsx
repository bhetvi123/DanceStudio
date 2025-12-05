// src/utils/validation.js

export function validateSignup({ email, password, dob, phone }) {
  let errors = {};

  // Simple Email Validation
  if (!email) {
    errors.email = "Email is required";
  } else if (!email.includes("@")) {
    errors.email = "Invalid email format";
  }

  // Password validation
  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  } else if (password.length > 20) {
    errors.password = "Password cannot exceed 20 characters";
  }

  // DOB validation → Age must be 13+
  if (!dob) {
    errors.dob = "Date of birth is required";
  } else {
    const birthYear = new Date(dob).getFullYear();
    const currentYear = new Date().getFullYear();
    const age = currentYear - birthYear;

    if (age < 13) {
      errors.dob = "You must be at least 13 years old";
    }
  }

  // Phone validation
  if (!phone) {
    errors.phone = "Phone number is required";
  } else if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Phone number must be 10 digits";
  }

  return errors;
}

export function validateLogin({ email, password }) {
  let errors = {};

  if (!email) {
    errors.email = "Email is required";
  } else if (!email.includes("@")) {
    errors.email = "Invalid email format";
  }

  if (!password) {
    errors.password = "Password is required";
  }

  return errors;
}
