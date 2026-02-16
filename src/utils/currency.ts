import currency from 'currency.js';

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
  rate: number; // Exchange rate relative to USD
}

export const currencies: Record<string, CurrencyConfig> = {
  AED: { code: 'AED', symbol: 'AED', name: 'UAE Dirham', rate: 3.63 },
  // SAR: { code: 'SAR', symbol: '﷼', name: 'Saudi Riyal', rate: 3.75 },
  // QAR: { code: 'QAR', symbol: 'ر.ق', name: 'Qatari Riyal', rate: 3.64 },
  // BHD: { code: 'BHD', symbol: '.د.ب', name: 'Bahraini Dinar', rate: 0.376 },
  // OMR: { code: 'OMR', symbol: 'ر.ع.', name: 'Omani Rial', rate: 0.385 },
  // IQD: { code: 'IQD', symbol: 'ع.د', name: 'Iraqi Dinar', rate: 1309.0 },
  // JOD: { code: 'JOD', symbol: 'د.ا', name: 'Jordanian Dinar', rate: 0.708 },
  // LBP: { code: 'LBP', symbol: 'ل.ل', name: 'Lebanese Pound', rate: 15000.0 },
  // KWD: { code: 'KWD', symbol: 'د.ك', name: 'Kuwaiti Dinar', rate: 0.308 },
  // INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 83.0 },
  // PKR: { code: 'PKR', symbol: '₨', name: 'Pakistani Rupee', rate: 279.0 },
  // RUB: { code: 'RUB', symbol: '₽', name: 'Russian Ruble', rate: 92.0 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1.0 },
};

export function convertCurrency(amount: number, fromCurrency: string, toCurrency: string): number {
  const from = currencies[fromCurrency];
  const to = currencies[toCurrency];

  if (!from || !to) {
    throw new Error('Invalid currency code');
  }

  // Convert to USD first, then to target currency
  const usdAmount = amount / from.rate;
  return currency(usdAmount * to.rate).value;
}

export function formatCurrencyValue(amount: number, currencyCode: string): string {
  const config = currencies[currencyCode];
  if (!config) {
    throw new Error('Invalid currency code');
  }

  return currency(amount, {
    symbol: config.symbol,
    precision: currencyCode === 'BHD' || currencyCode === 'KWD' || currencyCode === 'OMR' ? 3 : 2,
  }).format();
}