import { useState, useCallback } from 'react';
import ShippingForm from './ShippingForm';
import ShippingOptions from './ShippingOptions';
import PaymentSection from './PaymentSection';
import { ShippingAddress } from '../../types';
import { swftboxAPI } from '../../services/api/swftbox';
import { useCart } from '../../hooks/useCart';
import toast from 'react-hot-toast';
import { fedexAPI } from '../../services/api/fedex';

interface Props {
  onShippingCostChange: (cost: number) => void;
  onPaymentSuccess: () => void;
  totalBill: number;
  paymentLoading: boolean;
  address: any;
  setAddress: any;
  isProcessing: boolean;
  setIsProcessing: any;
  handleSubmit: any;
}

export default function ShippingSection(
  { onShippingCostChange,
    totalBill,
    paymentLoading,
    onPaymentSuccess,
    address,
    setAddress,
    isProcessing,
    setIsProcessing,
    handleSubmit
  }: Props) {
  const { items, allItemsHaveVendorLTA } = useCart();
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);
  const [shippingRates, setShippingRates] = useState<any[]>([]);
  const [selectedShippingRate, setSelectedShippingRate] = useState<string | null>(null);
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  console.log("allItemsHaveVendorLTA", allItemsHaveVendorLTA())
  const handleAddressSubmit = useCallback(async (address: ShippingAddress) => {
    console.log("address", address)
    setIsCalculatingShipping(true);
    let rates;
    let internationalRates: any;
    try {
      if (allItemsHaveVendorLTA() && address.isInternational) {
        console.log("internationalRates_01")
        rates = await swftboxAPI.calculateRates(address, items, 'Dubai', 'AE');
        internationalRates = await fedexAPI.calculateRates(address, items, 'Dubai', 'AE');
      } else if (allItemsHaveVendorLTA()) {

        rates = await fedexAPI.calculateRates(address, items, 'Dubai', 'AE');
      } else {
        rates = await swftboxAPI.calculateRates(address, items, 'Dubai', 'AE');
      }


      if (allItemsHaveVendorLTA() && address.isInternational) {

        const combinedRates = rates.map(rate => {
          const matchingInternationalRate = internationalRates.find((ir: any) => ir.id == 'priority');
          console.log("matchingInternationalRate", matchingInternationalRate)
          if (matchingInternationalRate) {
            return {
              ...rate,
              price: rate.price + matchingInternationalRate.price,
              provider: `${rate.provider} & ${matchingInternationalRate.provider}`
            };
          }
          return rate;
        });

        console.log("internationalRates", combinedRates)
       setShippingRates(combinedRates);
        setShippingAddress(address);

        if (combinedRates.length > 0) {
          const activeRate = combinedRates.find(rate => rate.active);
          if (activeRate) {
            setSelectedShippingRate(activeRate.id);
            onShippingCostChange(activeRate.price);
          }
        }

      } else {
        setShippingRates(rates);
        setShippingAddress(address);

        if (rates.length > 0) {
          const activeRate = rates.find(rate => rate.active);
          if (activeRate) {
            setSelectedShippingRate(activeRate.id);
            onShippingCostChange(activeRate.price);
          }
        }
      }


      // Scroll to top after rates are loaded
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const shippingOptionsElement = document.getElementById('shipping-options');
      if (shippingOptionsElement) {
        shippingOptionsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } catch (error) {
      console.error('Failed to calculate shipping:', error);
      toast.error('Unable to calculate shipping rates. Please try again.');
    } finally {
      setIsCalculatingShipping(false);
    }
  }, [items, onShippingCostChange]);

  const handleShippingSelect = useCallback((rateId: string) => {
    setSelectedShippingRate(rateId);
    const rate = shippingRates.find(r => r.id === rateId);
    if (rate) {
      onShippingCostChange(rate.price);
    }
  }, [shippingRates, onShippingCostChange]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-6">
        {!showPayment ? 'Shipping Information' : 'Payment Method'}
      </h2>

      {!showPayment ? (
        <>
          {!shippingAddress ? (
            <ShippingForm
              onSubmit={handleAddressSubmit}
              isLoading={isCalculatingShipping}
              address={address}
              setAddress={setAddress}
            />
          ) : (
            <div className="space-y-6">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Delivery Address</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{shippingAddress.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">{shippingAddress.phone}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {shippingAddress.addressLine1}, {shippingAddress.building}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {shippingAddress.area}, {shippingAddress.city}
                </p>
                <button
                  onClick={() => setShippingAddress(null)}
                  className="text-sm text-[#40E0D0] hover:text-[#20B2AA] mt-2"
                >
                  Change Address
                </button>
              </div>

              <div id="shipping-options">
                <h3 className="font-medium text-gray-900 dark:text-white mb-4">Shipping Options</h3>
                <ShippingOptions
                  rates={shippingRates}
                  selectedRate={selectedShippingRate}
                  onSelect={handleShippingSelect}
                />
              </div>

              {selectedShippingRate && (
                <button
                  onClick={() => setShowPayment(true)}
                  className="w-full bg-[#40E0D0] text-white py-2 px-4 rounded-md hover:bg-[#20B2AA] transition-colors"
                >
                  Continue to Payment
                </button>
              )}
            </div>
          )}
        </>
      ) : (
        <PaymentSection
          total={totalBill}
          onPaymentComplete={onPaymentSuccess}
          paymentLoading={paymentLoading}
          isProcessing={isProcessing}
          setIsProcessing={setIsProcessing}
          handleSubmit={handleSubmit}
        />
      )}
    </div>
  );
}