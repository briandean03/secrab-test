import { useState, FormEvent } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { LuLoaderCircle } from "react-icons/lu";
import toast from 'react-hot-toast';
import { formatCurrency } from '../../utils/format';

interface Props {
  amount: number;
  onPaymentComplete: () => void;
  isProcessing: boolean;
  setIsProcessing: any;
  handleSubmit: any;
}

export default function CreditCardForm(
  { amount,
    onPaymentComplete,
    isProcessing,
    setIsProcessing,
    handleSubmit
  }: Props) {
  const stripe = useStripe();
  const elements = useElements();
  const [hasError, setHasError] = useState(true);
  const [isCardComplete, setIsCardComplete] = useState(false);

  const handleCardChange = (event: any) => {
    setHasError(event.error ? true : false);
    setIsCardComplete(event.complete);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Amount to be charged: {formatCurrency(amount)}
        </p>
        <div className="p-4 bg-white dark:bg-gray-700 rounded-md shadow-sm">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
              hidePostalCode: true,
              showIcon: true,
            }}
            onChange={handleCardChange}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={!stripe || isProcessing || hasError || !isCardComplete}
        className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#40E0D0] hover:bg-[#20B2AA] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#40E0D0] disabled:opacity-50 transition-colors"
      >
        {isProcessing ? (
          <>
            <LuLoaderCircle className="animate-spin h-5 w-5 mr-2" />
            Processing Payment...
          </>
        ) : (
          'Pay Now'
        )}
      </button>
    </form>
  );
}