import { useState } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { getStripe } from '../../services/api/stripe';
import { STRIPE_CONFIG } from '../../config/stripe';
import CreditCardForm from './CreditCardForm';
import PaymentMethod from './PaymentMethod';
import PaymentConfirmation from './PaymentConfirmation';
import LoadingOverlay from '../common/LoadingOverlay';
import { useCart } from '../../hooks/useCart';

interface Props {
  total: number;
  onPaymentComplete: () => void;
  paymentLoading: boolean;
  isProcessing: boolean;
  setIsProcessing: any;
  handleSubmit: any;
}

type PaymentMethod = 'card' | 'cod' | 'cod-card';

export default function PaymentSection(
  { total,
    onPaymentComplete,
    paymentLoading,
    isProcessing,
    setIsProcessing,
    handleSubmit
  }: Props) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('card');
  const cartVendorId = useCart(state => {
    const firstItem = state.items[0];
    if (!firstItem || !firstItem.attributes) {
      return undefined; // Handle the case where there are no items or attributes in the cart
    }
    const vendorAttribute = firstItem.attributes.find((attr: { name: string }) => attr.name === 'Vendor_ID');
    return vendorAttribute?.options[0];
  });
  return (
    <div className="space-y-6 relative">
      {(isProcessing || paymentLoading) && <LoadingOverlay />}
       {
          cartVendorId?.startsWith('LTA') ?    <div className="space-y-2">

        {(['card'] as const).map((method) => (
          <PaymentMethod
            key={method}
            method={method}
            selected={selectedMethod === method}
            onSelect={() => setSelectedMethod(method)}
            isProcessing={isProcessing}
          />
        ))}
      </div> :    <div className="space-y-2">

        {(['card', 'cod', 'cod-card'] as const).map((method) => (
          <PaymentMethod
            key={method}
            method={method}
            selected={selectedMethod === method}
            onSelect={() => setSelectedMethod(method)}
            isProcessing={isProcessing}
          />
        ))}
      </div>
        }


      <div className="mt-6">
        {selectedMethod === 'card' ? (
          <CreditCardForm
            amount={total}
            onPaymentComplete={onPaymentComplete}
            isProcessing={isProcessing}
            setIsProcessing={setIsProcessing}
            handleSubmit={handleSubmit}
          />
        ) : (
          <PaymentConfirmation
            isProcessing={isProcessing}
            method={selectedMethod}
            total={total}
            onConfirm={onPaymentComplete}
            paymentLoading={paymentLoading}
          />
        )}
      </div>
    </div>
  );
}