import { useState } from 'react';
import { LuX, LuCircleAlert  } from 'react-icons/lu';
import { Part } from '../../types';
import { getWarrantyDays } from '../../utils/warranty';
import { formatWarrantyPeriod } from '../../utils/warranty';
import toast from 'react-hot-toast';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  product: Part;
  orderDate: string;
}

export default function ReturnModal({ isOpen, onClose, product, orderDate }: Props) {
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const warrantyDays = getWarrantyDays(product.category, product.condition);
  const orderDateObj = new Date(orderDate);
  const currentDate = new Date();
  const daysSinceOrder = Math.floor((currentDate.getTime() - orderDateObj.getTime()) / (1000 * 60 * 60 * 24));
  const isWithinWarranty = daysSinceOrder <= warrantyDays;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send return request email
      const emailData = {
        to: 'digital.marketing@secrab.store',
        subject: `Return Request - ${product.name}`,
        content: `
          Product: ${product.name}
          SKU: ${product.sku}
          Order Date: ${new Date(orderDate).toLocaleDateString()}
          Days Since Order: ${daysSinceOrder}
          Within Warranty: ${isWithinWarranty ? 'Yes' : 'No'}
          Warranty Period: ${formatWarrantyPeriod(warrantyDays)}

          Reason: ${reason}
          Description: ${description}
        `
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      toast.success('Return request submitted successfully');
      onClose();
    } catch (error) {
      toast.error('Failed to submit return request');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Return Request
            </h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <LuX className="h-6 w-6" />
            </button>
          </div>

          {!isWithinWarranty && (
            <div className="mb-6 bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
              <div className="flex items-start">
                <LuCircleAlert className="h-5 w-5 text-red-500 mt-0.5 mr-2" />
                <div>
                  <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                    Outside Warranty Period
                  </h3>
                  <p className="mt-1 text-sm text-red-700 dark:text-red-300">
                    This item is no longer under warranty. The warranty period of {formatWarrantyPeriod(warrantyDays)} has expired.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Return Reason
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
                className="w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-[#40E0D0] focus:ring-[#40E0D0] dark:bg-gray-700"
              >
                <option value="">Select a reason</option>
                <option value="defective">Defective/Not working</option>
                <option value="damaged">Damaged on arrival</option>
                <option value="wrong_item">Wrong item received</option>
                <option value="not_as_described">Not as described</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
                className="w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-[#40E0D0] focus:ring-[#40E0D0] dark:bg-gray-700"
                placeholder="Please provide details about the issue..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#40E0D0] hover:bg-[#20B2AA] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#40E0D0] disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Return Request'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}