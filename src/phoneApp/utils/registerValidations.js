/**
 * Client-side validation helpers for the Register form.
 * Mirrors the logic used in the web client's RegisterValidations.js
 */

/**
 * Validates an email address format.
 * @param {string} email - The email string to validate.
 * @returns {string} - An error message if invalid, or an empty string if valid.
 */
export const validateEmail = (email) => {
  if (!email) return 'field is required';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'please enter a valid email address';
  return '';
};

/**
 * Validates a password based on complexity requirements.
 * @param {string} password - The password string to validate.
 * @returns {string} - An error message if invalid, or an empty string if valid.
 */
export const validatePassword = (password) => {
  if (!password) return 'Password is required.';
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  if (!passwordRegex.test(password))
    return 'Must be at least 8 characters long and contain both letters and numbers.';
  return '';
};

/**
 * Validates an Israeli phone number format.
 * @param {string} phone - The phone number string to validate.
 * @returns {string} - An error message if invalid, or an empty string if valid.
 */
export const validatePhone = (phone) => {
  if (!phone) return 'field is required';
  const phoneRegex = /^05\d{8}$/;
  if (!phoneRegex.test(phone))
    return 'phone number must start with 05 and be exactly 10 digits long';
  return '';
};
