import { LuCreditCard,LuBanknote,LuTruck } from "react-icons/lu";

interface PaymentMethodProps {
  method: 'card' | 'cod' | 'cod-card';
  selected: boolean;
  onSelect: () => void;
  isProcessing: boolean;
}

export default function PaymentMethod({ method, isProcessing, selected, onSelect }: PaymentMethodProps) {
  const methodConfig = {
    card: {
      icon: LuCreditCard,
      title: 'Credit Card',
      description: 'Pay now securely'
    },
    cod: {
      icon: LuBanknote,
      title: 'Cash on Delivery',
      description: 'Pay when you receive'
    },
    'cod-card': {
      icon: LuTruck,
      title: 'Card on Delivery',
      description: 'Pay by card at delivery'
    }
  };

  const { icon: Icon, title, description } = methodConfig[method];

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={isProcessing}
      className={`w-full p-4 border disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-left transition-colors flex items-center ${
        selected
          ? 'border-[#40E0D0] bg-[#40E0D0]/5'
          : 'border-gray-200 hover:border-[#40E0D0]'
      }`}
    >
      <Icon className="h-5 w-5 mr-3" />
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm text-gray-500">{description}</div>
      </div>
    </button>
  );
}