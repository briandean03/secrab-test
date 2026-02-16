import { customAlphabet } from 'nanoid';

const lowercase = 'abcdefghijklmnopqrstuvwxyz';
const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const numbers = '0123456789';
const special = '@#$%^&*';

export function generatePassword(): string {
  // Create separate nanoid generators for each character set
  const getLowercase = customAlphabet(lowercase, 1);
  const getUppercase = customAlphabet(uppercase, 1);
  const getNumber = customAlphabet(numbers, 1);
  const getSpecial = customAlphabet(special, 1);
  const getAllChars = customAlphabet(lowercase + uppercase + numbers, 4);

  // Ensure at least one of each required character type
  return (
    getLowercase() +
    getUppercase() +
    getNumber() +
    getSpecial() +
    getAllChars() +
    getAllChars()
  );
}

export function getPasswordStrength(password: string): {
  score: number;
  feedback: string;
} {
  let score = 0;
  const checks = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    numbers: /\d/.test(password),
    special: /[@#$%^&*]/.test(password),
  };

  // Calculate score
  if (checks.length) score += 2;
  if (checks.lowercase) score += 2;
  if (checks.uppercase) score += 2;
  if (checks.numbers) score += 2;
  if (checks.special) score += 2;

  // Additional points for length beyond minimum
  score += Math.min(2, Math.floor((password.length - 8) / 2));

  let feedback = '';
  if (score < 4) {
    feedback = 'Very Weak';
  } else if (score < 6) {
    feedback = 'Weak';
  } else if (score < 8) {
    feedback = 'Moderate';
  } else if (score < 10) {
    feedback = 'Strong';
  } else {
    feedback = 'Very Strong';
  }

  return { score, feedback };
}

export function getStrengthColor(score: number): string {
  if (score < 4) {
    return 'bg-red-500';
  } else if (score < 6) {
    return 'bg-orange-500';
  } else if (score < 8) {
    return 'bg-yellow-500';
  } else if (score < 10) {
    return 'bg-green-500';
  } else {
    return 'bg-emerald-500';
  }
}