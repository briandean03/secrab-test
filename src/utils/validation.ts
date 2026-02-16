export function validatePassword(password: string): { isValid: boolean; error: string } {
  if (password.length < 8) {
    return {
      isValid: false,
      error: 'Password must be at least 8 characters long'
    };
  }

  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  if (!hasLetter || !hasNumber) {
    return {
      isValid: false,
      error: 'Password must contain both letters and numbers'
    };
  }

  return {
    isValid: true,
    error: ''
  };
}