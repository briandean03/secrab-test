import { useState, FormEvent } from 'react';
import { LuLoaderCircle,LuEye,LuEyeOff,LuRefreshCw } from "react-icons/lu";
import { useAuth } from '../../hooks/useAuth';
import PhoneInput from '../common/PhoneInput';
import { validatePassword } from '../../utils/validation';
import { generatePassword, getPasswordStrength, getStrengthColor } from '../../utils/passwordGenerator';
import CheckboxCaptcha from '../common/CheckboxCaptcha';
import { countryData } from '../../utils/countryData';
import { cityData } from '../../utils/cityData';

interface Props {
  onClose: () => void;
}

type CountryCode = keyof typeof countryData;

export default function SignUpForm({ onClose }: Props) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    mobile: '',
    street: '',
    city: '',
    country: '' as CountryCode
  });
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [isHumanVerified, setIsHumanVerified] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const { signUp, isLoading } = useAuth();

  const passwordStrength = getPasswordStrength(formData.password);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Validate password
    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      setPasswordError(passwordValidation.error);
      return;
    }

    // Check human verification
    if (!isHumanVerified) {
      alert('Please complete the human verification');
      return;
    }

    // Check terms acceptance
    if (!acceptedTerms) {
      alert('Please accept the terms and conditions');
      return;
    }

    const success = await signUp(
      formData.email,
      formData.password,
      formData.firstName,
      formData.lastName,
      {
        mobile: formData.mobile,
        street: formData.street,
        city: formData.city,
        country: formData.country
      }
    );
    if (success) {
      onClose();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      if (name === 'country') {
        // Reset city when country changes
        return { ...prev, [name]: value, city: '' };
      }
      return { ...prev, [name]: value };
    });

    if (name === 'password') {
      setPasswordError('');
    }
  };

  const handlePhoneChange = (value: string) => {
    setFormData(prev => ({ ...prev, mobile: value }));
  };

  const handleGeneratePassword = () => {
    const newPassword = generatePassword();
    setFormData(prev => ({ ...prev, password: newPassword }));
    setShowPassword(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className='flex gap-4'>
          <div>
        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          First Name
        </label>
        <input
          type="text"
          id="firstName"
          name="firstName"
          required
          value={formData.firstName}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md metallic-input"
        />
      </div>

      <div>
        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Last Name
        </label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          required
          value={formData.lastName}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md metallic-input"
        />
      </div>
    </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md metallic-input"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Password
        </label>
        <div className="mt-1 relative">
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            required
            minLength={8}
            value={formData.password}
            onChange={handleChange}
            className="block w-full pr-24 rounded-md metallic-input"
          />
          <div className="absolute inset-y-0 right-0 flex items-center">
            <button
              type="button"
              onClick={handleGeneratePassword}
              className="p-2 text-gray-400 hover:text-gray-600"
              title="Generate strong password"
            >
              <LuRefreshCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? (
                <LuEyeOff className="h-4 w-4" />
              ) : (
                <LuEye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
        {passwordError && (
          <p className="mt-1 text-sm text-red-600">{passwordError}</p>
        )}
        {formData.password && !passwordError && (
          <div className="mt-1">
            <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${getStrengthColor(passwordStrength.score)} transition-all duration-300`}
                style={{ width: `${(passwordStrength.score / 10) * 100}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Password strength: {passwordStrength.feedback}
            </p>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Phone Number
        </label>
        <div className="mt-1">
          <PhoneInput
            value={formData.mobile}
            onChange={handlePhoneChange}
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="street" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Street Address
        </label>
        <input
          type="text"
          id="street"
          name="street"
          required
          value={formData.street}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md metallic-input"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="country" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Country
          </label>
          <select
            id="country"
            name="country"
            required
            value={formData.country}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md metallic-input"
          >
            <option value="">Select Country</option>
            {Object.entries(countryData).map(([code, data]) => (
              <option key={code} value={code}>
                {data.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            City
          </label>
          <select
            id="city"
            name="city"
            required
            value={formData.city}
            onChange={handleChange}
            disabled={!formData.country}
            className="mt-1 block w-full rounded-md metallic-input disabled:opacity-50"
          >
            <option value="">Select City</option>
            {formData.country && cityData[formData.country]?.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Human Verification
        </label>
        <div className="mt-1">
          <CheckboxCaptcha onVerify={setIsHumanVerified} />
        </div>
      </div>

      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            id="terms"
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="h-4 w-4 text-[#40E0D0] focus:ring-[#40E0D0] border-gray-300 rounded"
            required
          />
        </div>
        <div className="ml-3">
          <label htmlFor="terms" className="text-sm text-gray-600 dark:text-gray-400">
            I agree to the{' '}
            <a href="/terms" className="text-[#40E0D0] hover:text-[#20B2AA]">
              Terms and Conditions
            </a>
            {' '}and{' '}
            <a href="/privacy" className="text-[#40E0D0] hover:text-[#20B2AA]">
              Privacy Policy
            </a>
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#40E0D0] hover:bg-[#20B2AA] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#40E0D0] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <LuLoaderCircle className="h-5 w-5 animate-spin" />
        ) : (
          'Create Account'
        )}
      </button>
    </form>
  );
}