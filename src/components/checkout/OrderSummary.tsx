import { useMemo } from 'react';
import { CartItem } from '../../hooks/useCart';
import { useCurrency } from '../../context/CurrencyContext';
import { convertCurrency, formatCurrencyValue } from '../../utils/currency';

interface Props {
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  serviceFee: number;
  totalBill: number;
}

export default function OrderSummary({ items, subtotal,serviceFee,totalBill, shippingCost }: Props) {
  const { currentCurrency } = useCurrency();

  // const serviceFeePercentage = 0.041; // 4.1%
  // const serviceFee = subtotal * serviceFeePercentage;

  // const total = useMemo(() => {
  //   return subtotal + shippingCost + serviceFee;
  // }, [subtotal, shippingCost, serviceFee]);

    const formatPrice = (amount: number) => {
    const converted = convertCurrency(amount, 'AED', currentCurrency.code);
    return formatCurrencyValue(converted, currentCurrency.code);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between">
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
            </div>
            <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
          </div>
        ))}

        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
            {/* <span>AED{subtotal}</span> */}
          </div>

          <div className="flex justify-between text-sm">
            <span>Service Fee (4.1%)</span>
            <span>{formatPrice(serviceFee)}</span>
            {/* <span>AED{serviceFee}</span> */}
          </div>

          <div className="flex justify-between text-sm">
            <span>Shipping</span>
            <span>
              {shippingCost ? formatPrice(shippingCost) : 'Calculated after address confirmation'}
            </span>
          </div>

          {shippingCost > 0 && (
            <div className="flex justify-between font-medium text-lg mt-4 border-t pt-4">
              <span>Total</span>
              <span>{formatPrice(totalBill)}</span>
              {/* <span>AED {total}</span> */}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 text-xs text-gray-500 flex flex-col gap-2">
        <p>* Service fee includes payment processing and platform maintenance</p>
        <p>* Total price may be rounded to the nearest whole number for convenience</p>
      </div>
    </div>
  );
}