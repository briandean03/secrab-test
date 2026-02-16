import { useState } from 'react';

import { LuCoins } from "react-icons/lu";

import { useCurrency } from '../context/CurrencyContext';
import { currencies } from '../utils/currency';

export default function CurrencySelector() {
  const { currentCurrency, setCurrency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-[#40E0D0] dark:hover:text-[#40E0D0]"
      >
        <LuCoins className="h-5 w-5" />
        <span className="text-sm font-medium">{currentCurrency.code}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 z-50">
          {Object.entries(currencies).map(([code, config]) => (
            <button
              key={code}
              onClick={() => {
                setCurrency(code);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-4 py-2 text-sm ${
                currentCurrency.code === code
                  ? 'text-[#40E0D0] bg-gray-100 dark:bg-gray-700'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {config.symbol} {config.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}