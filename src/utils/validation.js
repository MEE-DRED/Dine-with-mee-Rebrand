export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password) {
  return password && password.length >= 6;
}

export function validateName(name) {
  return name && name.trim().length >= 2;
}

export function validateForm(values, rules) {
  const errors = {};

  Object.keys(rules).forEach((field) => {
    const rule = rules[field];
    const value = values[field];

    if (rule.required && (!value || !value.trim())) {
      errors[field] = `${rule.label || field} is required`;
    } else if (rule.type === "email" && value && !validateEmail(value)) {
      errors[field] = "Invalid email address";
    } else if (rule.type === "password" && value && !validatePassword(value)) {
      errors[field] = "Password must be at least 6 characters";
    } else if (rule.minLength && value && value.length < rule.minLength) {
      errors[field] = `${rule.label || field} must be at least ${rule.minLength} characters`;
    }
  });

  return errors;
}
