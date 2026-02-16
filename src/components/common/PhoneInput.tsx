import { useState, useEffect } from 'react';
import { LuChevronDown } from "react-icons/lu";
import { parsePhoneNumber, AsYouType, getExampleNumber } from 'libphonenumber-js';
import { countryData } from '../../utils/countryData';

type CountryCode = keyof typeof countryData;

interface Props {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  required?: boolean;
  defaultValue?: string;
}

export default function PhoneInput({ value, onChange, className = '', required = false, defaultValue }: Props) {
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>('AE');
  const [displayValue, setDisplayValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [suggestedMax, setSuggestedMax] = useState(15);

  useEffect(() => {
    // Suggest a max length based on country example, but do not enforce strictly
    try {
      const example = getExampleNumber(selectedCountry, 'mobile');
      if (example) {
        setSuggestedMax(example.nationalNumber.length);
      }
    } catch (error) {
      setSuggestedMax(15);
    }
  }, [selectedCountry]);

  useEffect(() => {
    if (value) {
      try {
        const phoneNumber = parsePhoneNumber(value);
        if (phoneNumber && phoneNumber.country && phoneNumber.country in countryData) {
          setSelectedCountry(phoneNumber.country as CountryCode);
          // Only update display if it differs to avoid cursor jumps
          const national = phoneNumber.nationalNumber.toString();
          setDisplayValue(prev => (prev.replace(/\D/g, '') !== national ? new AsYouType(phoneNumber.country as CountryCode).input(national) : prev));
        }
      } catch (error) {
        // keep current displayValue on parse errors
      }
    }
  }, [value]);

  const reformatWithCountry = (country: CountryCode, digits: string) => {
    const asYouType = new AsYouType(country);
    const formatted = asYouType.input(digits);
    setDisplayValue(formatted);
    // propagate E.164 (valid or raw)
    try {
      const phoneNumber = parsePhoneNumber(`+${countryData[country].code}${digits}`);
      if (phoneNumber && phoneNumber.isValid()) {
        onChange(phoneNumber.format('E.164'));
      } else {
        onChange(`+${countryData[country].code}${digits}`);
      }
    } catch (e) {
      onChange(`+${countryData[country].code}${digits}`);
    }
  };

  const handleCountryChange = (country: CountryCode) => {
    // Preserve current digits when switching countries
    const digits = displayValue.replace(/\D/g, '');
    setSelectedCountry(country);
    setIsOpen(false);
    reformatWithCountry(country, digits);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawDigits = e.target.value.replace(/\D/g, '');
    // Allow generous limit to avoid unintended truncation on country switches
    const LIMIT = Math.max(20, suggestedMax);
    const cappedDigits = rawDigits.slice(0, LIMIT);
    reformatWithCountry(selectedCountry, cappedDigits);
  };

  const getPlaceholder = () => {
    try {
      const example = getExampleNumber(selectedCountry, 'mobile');
      return example ? example.formatNational() : 'Enter phone number';
    } catch (error) {
      return 'Enter phone number';
    }
  };

  return (
    <div className="relative">
      <div className="flex">
        <button
          type="button"
          className="flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="mr-2">{countryData[selectedCountry].flag}</span>
          <span className="hidden sm:inline">+{countryData[selectedCountry].code}</span>
          <LuChevronDown className="h-4 w-4 ml-1" />
        </button>
        <input
          type="tel"
          defaultValue={defaultValue}
          value={displayValue}
          onChange={handleInputChange}
          className={`flex-1 rounded-r-md metallic-input ${className}`}
          placeholder={getPlaceholder()}
          required={required}
        />
      </div>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full max-h-60 overflow-auto rounded-md bg-white dark:bg-gray-800 shadow-lg border border-gray-300 dark:border-gray-600">
          {Object.entries(countryData).map(([code, data]) => (
            <button
              key={code}
              type="button"
              className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-3"
              onClick={() => handleCountryChange(code as CountryCode)}
            >
              <span>{data.flag}</span>
              <span className="flex-1">{data.name}</span>
              <span className="text-gray-500">+{data.code}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}