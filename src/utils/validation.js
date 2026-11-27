const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(email.trim());
}

export const PASSWORD_RULES = [
  { id: 'length', label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { id: 'upper', label: 'One uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { id: 'lower', label: 'One lowercase letter', test: (p) => /[a-z]/.test(p) },
  { id: 'number', label: 'One number', test: (p) => /\d/.test(p) },
];

export function getPasswordChecks(password) {
  return PASSWORD_RULES.map((rule) => ({ ...rule, met: rule.test(password) }));
}

export function validateLogin({ email, password }) {
  const errors = {};

  if (!email.trim()) errors.email = 'Email is required';
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address';

  if (!password) errors.password = 'Password is required';

  return errors;
}

export function validateSignup({ firstName, lastName, email, password, confirmPassword }) {
  const errors = {};

  if (!firstName.trim()) errors.firstName = 'First name is required';
  if (!lastName.trim()) errors.lastName = 'Last name is required';

  if (!email.trim()) errors.email = 'Email is required';
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address';

  if (!password) errors.password = 'Password is required';
  else if (getPasswordChecks(password).some((check) => !check.met)) {
    errors.password = 'Password does not meet all the rules below';
  }

  if (!confirmPassword) errors.confirmPassword = 'Please re-enter your password';
  else if (confirmPassword !== password) errors.confirmPassword = 'Passwords do not match';

  return errors;
}

export function isValidPhone(phone) {
  const digitsOnly = phone.replace(/[\s\-()]/g, '');
  return /^\+?\d{8,15}$/.test(digitsOnly);
}

export function validateProfile({ firstName, lastName, phone }) {
  const errors = {};

  if (!firstName.trim()) errors.firstName = 'First name is required';
  if (!lastName.trim()) errors.lastName = 'Last name is required';
  if (phone.trim() && !isValidPhone(phone)) {
    errors.phone = 'Enter a valid phone number, e.g. 0412 345 678';
  }

  return errors;
}
