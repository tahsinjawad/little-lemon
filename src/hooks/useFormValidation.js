import { useState } from 'react';

// Re-validates all fields on every change; errors show only for fields the user has touched.
export function useFormValidation(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [savedValues, setSavedValues] = useState(initialValues);
  const [touched, setTouched] = useState({});

  const allErrors = validate(values);

  const errors = {};
  for (const field of Object.keys(allErrors)) {
    if (touched[field]) errors[field] = allErrors[field];
  }

  function setField(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function touchField(field) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function touchAll() {
    const all = {};
    for (const field of Object.keys(values)) all[field] = true;
    setTouched(all);
  }

  function reset(newValues = savedValues) {
    setValues(newValues);
    setSavedValues(newValues);
    setTouched({});
  }

  return {
    values,
    errors,
    isValid: Object.keys(allErrors).length === 0,
    isDirty: JSON.stringify(values) !== JSON.stringify(savedValues),
    setField,
    touchField,
    touchAll,
    reset,
  };
}
