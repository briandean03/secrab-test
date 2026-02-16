import { LuCheck, LuX } from 'react-icons/lu';
import { motion } from 'framer-motion';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  orderNumber?: string;
}

export default function PaymentSuccessModal({ isOpen, onClose, orderNumber }: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6 relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <LuX className="h-6 w-6" />
        </button>

        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 dark:bg-green-900 mb-4">
            <LuCheck className="h-8 w-8 text-green-500 dark:text-green-400" />
          </div>
          
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Payment Successful!
          </h3>
          
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Your payment has been processed successfully.
            {orderNumber && (
              <>
                <br />
                Order number: <span className="font-medium">{orderNumber}</span>
              </>
            )}
          </p>

          <button
            onClick={onClose}
            className="w-full bg-[#40E0D0] text-white py-2 px-4 rounded-md hover:bg-[#20B2AA] transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </motion.div>
    </div>
  );
}