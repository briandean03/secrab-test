import { formatCurrency } from '../../utils/format';

interface PaymentConfirmationProps {
  method: 'cod' | 'cod-card';
  total: number;
  onConfirm: () => void;
  paymentLoading: boolean;
  isProcessing: boolean;
}

export default function PaymentConfirmation({ method, total, onConfirm, paymentLoading }: PaymentConfirmationProps) {
  return (
    <div className="space-y-4">
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
        <h3 className="font-medium mb-2">
          {method === 'cod' ? 'Cash on Delivery' : 'Card on Delivery'} Details
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {method === 'cod'
            ? 'Please prepare exact amount of'
            : 'You will be charged'}{' '}
          {formatCurrency(total)} upon delivery.
        </p>
        {method === 'cod-card' && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Our delivery agent will bring a mobile card terminal.
          </p>
        )}
      </div>

      <button
        disabled={paymentLoading}
        onClick={() => onConfirm({
          method: method === 'cod' ? 'cod' : 'card',
          methodTitle: method === 'cod' ? 'Cash on Delivery' : 'Card on Delivery',
        } as { method: string; methodTitle: string })}
        className="w-full bg-[#40E0D0] text-white py-3 disabled:opacity-50 disabled:cursor-not-allowed px-4 rounded-md hover:bg-[#20B2AA] transition-colors"
      >
        {paymentLoading ? 'Processing Don\'t Close This Page' : 'Confirm Order'}
      </button>
    </div>
  );
}