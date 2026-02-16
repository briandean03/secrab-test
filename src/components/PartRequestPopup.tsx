import { useState, useEffect } from 'react';
import { LuX, LuLoaderCircle } from 'react-icons/lu';
import { useLocation } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import PhoneInput from './common/PhoneInput';
import toast from 'react-hot-toast';

// Create a global variable to track if a search has been performed
let hasSearched = false;

// Function to trigger search completion
export const triggerSearchComplete = () => {
  console.log('triggerSearchComplete called');
  hasSearched = true;
  // Reset the session storage to allow the popup to show again after a search
  sessionStorage.removeItem('hasShownPartRequestPopup');
};

// Function to manually open the popup
export const openPartRequestPopup = () => {
  console.log('openPartRequestPopup called');
  sessionStorage.removeItem('hasShownPartRequestPopup');
  hasSearched = true;
  // Trigger the popup to show immediately
  window.dispatchEvent(new CustomEvent('openPartRequestPopup'));
};

export default function PartRequestPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [partDetails, setPartDetails] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const location = useLocation();
  const { items } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    const hasShownPopup = sessionStorage.getItem('hasShownPartRequestPopup');
    const isProductPage = location.pathname.startsWith('/product/');
    const isCartEmpty = items.length === 0;

    console.log('PartRequestPopup debug:', {
      hasShownPopup,
      isProductPage,
      isCartEmpty,
      hasSearched,
      itemsLength: items.length
    });

    // Listen for manual popup trigger
    const handleManualOpen = () => {
      console.log('Manually opening PartRequestPopup');
      setIsOpen(true);
      sessionStorage.setItem('hasShownPartRequestPopup', 'true');
    };

    window.addEventListener('openPartRequestPopup', handleManualOpen);

    // Only show popup if:
    // 1. It hasn't been shown before
    // 2. Not on a product page
    // 3. Cart is empty
    // 4. A search has been performed
    if (!hasShownPopup && !isProductPage && isCartEmpty && hasSearched) {
      console.log('Setting up PartRequestPopup timer for 3 minutes');
      // Wait for three minutes after search results are displayed
      const timer = setTimeout(() => {
        console.log('PartRequestPopup timer triggered - opening popup');
        setIsOpen(true);
        sessionStorage.setItem('hasShownPartRequestPopup', 'true');
      }, 180000); // 180 seconds = 3 minutes

      return () => {
        clearTimeout(timer);
        window.removeEventListener('openPartRequestPopup', handleManualOpen);
      };
    }

    return () => {
      window.removeEventListener('openPartRequestPopup', handleManualOpen);
    };
  }, [location, items]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wp-json/secrab/v1/part-request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          partDetails,
          phoneNumber,
          userName: user?.name || 'Guest',
          userEmail: user?.email || '',
          userId: user?.id || null,
        }),
      });

      const result = await response.json();

      if (!response.ok) throw new Error(result.message || 'Failed to submit request');

      toast.success('Thank you! We will contact you about this part soon.');
      setPartDetails('');
      setPhoneNumber('');
      setIsOpen(false);
    } catch (error) {
      console.error('Error submitting request:', error);
      // @ts-ignore
      toast.error(error.message || 'Request failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6 relative animate-fade-in">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <LuX className="h-6 w-6" />
        </button>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Can't find what you're looking for?
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Tell us about the part you need and we'll help you find it.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="partDetails"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Part Details
            </label>
            <textarea
              id="partDetails"
              value={partDetails}
              onChange={(e) => setPartDetails(e.target.value)}
              placeholder="Please provide as much detail as possible (e.g., part name, car make/model/year, part number if available)"
              rows={4}
              className="w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-[#40E0D0] focus:ring-[#40E0D0] dark:bg-gray-700 dark:text-white resize-none"
              required
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label
              htmlFor="phoneNumber"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Phone Number
            </label>
            <PhoneInput
              value={phoneNumber}
              onChange={setPhoneNumber}
              required
            />
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-medium text-white bg-[#40E0D0] hover:bg-[#20B2AA] rounded-md transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <LuLoaderCircle className="animate-spin h-4 w-4 mr-2" />
                  Submitting...
                </>
              ) : (
                'Submit Request'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}