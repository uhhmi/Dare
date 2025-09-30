import { useState, useEffect } from "react";

function useFormValid() {
  const [ formData, updateFormData ] = useState({});
  const [ errors, setErrors ] = useState({});

  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  useEffect(() => {
    
    // Validate email
    if (formData.register_email && !validateEmail(formData.register_email)) {
      setErrors({
        ...errors,
        email: "Introduce a valid email."
      });
      return;
    }

    // Validate password match
    if (formData.register_password_confirmation && 
      formData.register_password !== formData.register_password_confirmation) {
      setErrors({
        ...errors,
        password: "Passwords do not match.",
        confirmPassword: "Passwords do not match."
      });
      return;
    }

    // Reset errors if everything is valid
    setErrors({});
    // eslint-disable-next-line
  }, [formData.register_email, formData.register_password, formData.register_password_confirmation]);

  return { formData, updateFormData, errors, setErrors };
}

export default useFormValid;
