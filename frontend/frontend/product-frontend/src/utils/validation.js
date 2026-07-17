export const trimValue = (value) => (typeof value === 'string' ? value.trim() : value);

export const validateRequired = (value, fieldName = 'This field') => {
  const trimmed = trimValue(value);
  if (!trimmed || (typeof trimmed === 'string' && trimmed.length === 0)) {
    return `${fieldName} is required.`;
  }
  return '';
};

export const validateName = (value) => {
  const trimmed = trimValue(value);
  if (!trimmed) return 'Name is required.';
  if (trimmed.length < 3) return 'Name must be at least 3 characters.';
  if (trimmed.length > 100) return 'Name cannot exceed 100 characters.';
  if (/^\d+$/.test(trimmed)) return 'Name cannot contain only numbers.';
  return '';
};

export const validateDescription = (value) => {
  const trimmed = trimValue(value);
  if (trimmed && trimmed.length > 500) return 'Description cannot exceed 500 characters.';
  return '';
};

export const validatePrice = (value) => {
  const trimmed = trimValue(value);
  if (!trimmed) return 'Price is required.';
  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric) || numeric <= 0) return 'Price must be a positive number.';
  return '';
};

export const validateQuantity = (value) => {
  const trimmed = trimValue(value);
  if (!trimmed) return 'Quantity is required.';
  if (!/^\d+$/.test(trimmed)) return 'Quantity must be a whole number.';
  const numeric = Number(trimmed);
  if (numeric < 0) return 'Quantity cannot be negative.';
  return '';
};

export const validateEmail = (value, required = true) => {
  const trimmed = trimValue(value);
  if (!trimmed && required) return 'Email is required.';
  if (!trimmed) return '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Please enter a valid email address.';
  return '';
};

export const validatePhone = (value, required = true, minLength = 10) => {
  const trimmed = trimValue(value);
  if (!trimmed && required) return 'Phone number is required.';
  if (!trimmed) return '';
  if (!/^\d+$/.test(trimmed)) return 'Phone number must contain digits only.';
  if (trimmed.length < minLength) return `Phone number must be at least ${minLength} digits.`;
  return '';
};

export const validateCategory = (value) => {
  const trimmed = trimValue(value);
  if (!trimmed) return 'Please select a category.';
  return '';
};

export const validateDate = (value) => {
  const trimmed = trimValue(value);
  if (!trimmed) return 'Date is required.';
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return 'Please enter a valid date.';
  return '';
};

export const sanitizeNumericInput = (value, allowDecimal = false) => {
  const sanitized = trimValue(value);
  if (sanitized === '') return '';
  const pattern = allowDecimal ? /[^\d.]/g : /\D/g;
  const cleaned = sanitized.replace(pattern, '');
  if (!allowDecimal) return cleaned;
  const parts = cleaned.split('.');
  if (parts.length > 2) {
    return `${parts[0]}.${parts.slice(1).join('')}`;
  }
  return cleaned;
};
