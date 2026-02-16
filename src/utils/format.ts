import { useCurrency } from '../context/CurrencyContext';
import { convertCurrency, formatCurrencyValue } from './currency';

export function formatCurrency(amountUSD: number): string {

  const { currentCurrency } = useCurrency();
  const convertedAmount = convertCurrency(amountUSD, 'AED', currentCurrency.code);
  // return formatCurrencyValue(convertedAmount, currentCurrency.code);
  return formatCurrencyValue(convertedAmount, currentCurrency.code);
}
// export function formatCurrency(amountUSD: number): string {
//   const { currentCurrency } = useCurrency();
//   // const convertedAmount = convertCurrency(amountUSD, 'USD', currentCurrency.code);
//   return formatCurrencyValue(amountUSD, currentCurrency.code);
//   // return Number(amountUSD)?.toFixed(2);
// }