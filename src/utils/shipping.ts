import { ShippingRate } from '../types';
import { formatCurrency } from './format';
const baseRates: ShippingRate[] = [
  {
    id: 'standard',
    service: 'Standard Delivery',
    price: Number(formatCurrency(18.75)),
    estimatedDays: '2-3 business days',
    provider: 'SECRAB Logistics'
  },
  // {
  //   id: 'express',
  //   service: 'Express Delivery',
  //   price: Number(formatCurrency(21.75)),
  //   estimatedDays: 'Next business day',
  //   provider: 'SECRAB Logistics'
  // },
  {
    id: 'same-day',
    service: 'Same Day Delivery',
    price: Number(formatCurrency(21.75)),
    estimatedDays: 'Today (order before 2 PM)',
    provider: 'SECRAB Logistics'
  }
];

const cityMultipliers: Record<string, number> = {
  'Dubai': 0,
  'Abu Dhabi': 0,
  'Sharjah': 0,
  'Ajman': 0,
  'Ras Al Khaimah': 0,
  'Fujairah': 0,
  'Umm Al Quwain': 0
};

export function getDefaultShippingRates(city: string, weight: number): ShippingRate[] {
  let basePrice = 0;

  if (city === 'Dubai' || city === 'Sharjah') {
    basePrice = 18.75;
  } else {
    basePrice = 21.75;
  }

  let weightCharge = 0;
  if (weight > 50) {
    weightCharge = 250;
  } else if (weight > 14) {
    weightCharge = (weight - 14) * 2;
  }

  return baseRates
    .filter(rate => {
      if (city === 'Fujairah' || city === 'Al Ain') {
        return rate.service === 'Next Day Delivery';
      }
      return true;
    })
    .map(rate => ({
      ...rate,
      price: Math.round((basePrice + weightCharge) * cityMultipliers[city] * 100) / 100
    }));
}