import { createContext, useContext, useState, useEffect } from 'react';
import { currencies, CurrencyConfig } from '../utils/currency';

interface CurrencyContextType {
  currentCurrency: CurrencyConfig;
  setCurrency: (code: string) => void;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currentCurrency, setCurrentCurrency] = useState<CurrencyConfig>(currencies.AED);

  useEffect(() => {
    const saved = localStorage.getItem('preferredCurrency');
    if (saved && currencies[saved]) {
      setCurrentCurrency(currencies[saved]);
    }
  }, []);

  const setCurrency = (code: string) => {
    if (currencies[code]) {
      setCurrentCurrency(currencies[code]);
      localStorage.setItem('preferredCurrency', code);
    }
  };

  return (
    <CurrencyContext.Provider value={{ currentCurrency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}