// Validar email
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Validar teléfono (9 dígitos numéricos)
export const validatePhone = (phone) => {
  const regex = /^[0-9]{9}$/;
  return regex.test(phone);
};

// Evaluar seguridad de contraseña
export const getPasswordStrength = (password) => {
  let score = 0;

  if (password.length >= 6) score++;
  if (/[A-Z]/.test(password)) score++; // mayúscula
  if (/[0-9]/.test(password)) score++; // número
  if (/[^A-Za-z0-9]/.test(password)) score++; // símbolo

  if (score <= 1) {
    return { label: 'Débil', color: 'red' };
  } else if (score === 2 || score === 3) {
    return { label: 'Media', color: 'orange' };
  } else {
    return { label: 'Fuerte', color: 'green' };
  }
};