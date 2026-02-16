import { useCurrency } from '../context/CurrencyContext';
import { convertCurrency, formatCurrencyValue } from '../utils/currency';

export function usePrice() {
  const { currentCurrency } = useCurrency();

  const formatPrice = (amountUSD: number) => {
    const converted = convertCurrency(amountUSD, 'USD', currentCurrency.code);
    return formatCurrencyValue(converted, currentCurrency.code);
  };

  return { formatPrice };
}