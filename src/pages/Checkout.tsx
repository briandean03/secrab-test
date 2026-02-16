import { FormEvent, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { useCart } from '../hooks/useCart';
import OrderSummary from '../components/checkout/OrderSummary';
import ShippingSection from '../components/checkout/ShippingSection';
import { ShippingAddress } from '../types';
import toast from 'react-hot-toast';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useAuth } from '../hooks/useAuth';
import axios from 'axios';
import { useCurrency } from '../context/CurrencyContext';
import PaymentSuccessModal from '../components/checkout/PaymentSuccessModal';
import PaymentDeclinedModal from '../components/checkout/PaymentDeclinedModal';

interface Props {
  initialAddress?: Partial<ShippingAddress>;
}

export default function Checkout({ initialAddress = {} }: Props) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const { user } = useAuth();
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showDeclinedModal, setShowDeclinedModal] = useState(false);
  const [paymentError, setPaymentError] = useState<string>();
  const [orderNumber, setOrderNumber] = useState<string>();

  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  console.log("items",items);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [orderData, setOrderData] = useState<any>(null);
  const { currentCurrency, setCurrency } = useCurrency();
  const cartVendorId = useCart(state => {
    const firstItem = state.items[0];
    if (!firstItem || !firstItem.attributes) {
      return undefined; // Handle the case where there are no items or attributes in the cart
    }
    const vendorAttribute = firstItem.attributes.find((attr: { name: string }) => attr.name === 'Vendor_ID');
    return vendorAttribute?.options[0];
  });
  const isLTA = cartVendorId?.startsWith('LTA');

  const [address, setAddress] = useState<ShippingAddress>({
    name: user?.name || '',
    phone: userData?.meta?.mobile || '',
    email: user?.email || '',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    isInternational: false,
    city: userData?.meta?.city || '',
    area: userData?.meta?.area || '',
    street: userData?.meta?.street || '',
    building: userData?.meta?.building_name_number || '',
    addressLine1: userData?.meta?.apartment_office_number || '',
    addressLine2: userData?.meta?.additional_address_details || '',
    landMark: userData?.meta?.landmark || '',
    coordinates: userData?.meta?.coordinates || '',
  });

  const [shippingCost, setShippingCost] = useState(0);
  const serviceFeePercentage = 0.041; // 4.1%
  const serviceFee = total * serviceFeePercentage;
  const totalBill = useMemo(() => {
    const rawTotal = Number(total) + Number(shippingCost) + Number(serviceFee);
    const decimal = rawTotal % 1;
    if (decimal < 0.5) {
      return Math.floor(rawTotal);
    } else {
      return Math.ceil(rawTotal);
    }
  }, [total, shippingCost, serviceFee]);

  const notifyAdminForLTA = async (orderId: any) => {
    try {
      const formData = new FormData();
      formData.append('order_id', orderId);
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wp-json/custom/v1/notify-lta-order`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error("Error sending notification:", error);
    }
  };

  const notifyAdminForLTAInternational = async (orderId: any) => {
    try {
      const formData = new FormData();
      formData.append('order_id', orderId);
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wp-json/custom/v1/notify-lta-order-international`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error("Error sending notification:", error);
    }
  };

  const updateOrderWithTracking = async (orderId: any, trackingNumber: any, userToken: any) => {
    try {
      const data = {
        meta_data: [
          {
            key: '_swftbox_tracking',
            value: trackingNumber,
          },
        ],
      };

      const response = await axios.put(
        `${import.meta.env.VITE_API_URL}/orders/${orderId}`,
        data,
        {
          headers: {
            'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.status === 200) {
        setPaymentLoading(false);
        clearCart();
        setOrderNumber(orderId);
        setShowSuccessModal(true);
        //   navigate('/');
        // toast.success('Order Updated with Custom Tracking');
      }
    } catch (error) {
      console.error('Error updating order:', error);
      toast.error('Error updating order tracking');
    }
  };

  const shippingOrder = async (orderData: any, method: any) => {
    console.log("orderData",orderData);
    try {
      const api = `${import.meta.env.VITE_SWFTBOX_API}/orders`;
      const store = orderData?.stores?.[0];
      const body = {
        "reference": String(orderData?.id),
        "trackingNumber": String(orderData?.id),
        "brandName": orderData?.line_items?.map((item: any) => item?.name)[0],
        "currency": currentCurrency.code,
        "retailerLocationIdentifier": 0,
        "retailerLocation": {
          "name": store?.name || "Not Available",
          "country": store?.country || "Not Available",
          "city": store?.city || "Not Available",
          "countryCode": store?.countryCode || "Not Available",
          "addressLine1": store?.address?.street_1 ? store?.address?.street_1 : 'Not Available',
          "addressLine2": store?.address?.street_2 ? store?.address?.street_2 : 'Not Available',
          "company": store?.name || "Not Available",
        },
        "customerInfo": {
          "name": orderData?.shipping?.first_name + " " + orderData?.shipping?.last_name,
          "phone": orderData?.shipping?.phone,
          "email": orderData?.shipping?.email,
          "country": orderData?.shipping?.country,
          "city": orderData?.shipping?.city,
          "countryCode": orderData?.shipping?.countryCode,
          "addressLine1": orderData?.shipping?.address_1,
          "addressLine2": orderData?.shipping?.address_2,
          "company": orderData?.shipping?.company,
          "area": orderData?.shipping?.area,
          "street": orderData?.shipping?.street,
          "building": orderData?.shipping?.building,
          "landMark": orderData?.shipping?.landMark,
          "coordinates": {
            "latitude": 0,
            "longitude": 0
          }
        },
        "paymentAmount": method?.method === 'stripe' ? 0 : totalBill,
        "profileName": "string",
        "isReverse": !true,
        "requireDeliveryNote": !true,
        "requireProofOfId": !true,
        "requireCustomerProofSignature": !true,
        "deliveryInstructions": "string",
        "fulfillmentInstructions": "string",
        "packageCount": orderData?.line_items?.length,
        "items": orderData?.line_items?.map((item: any) => ({
          "quantity": item?.quantity,
          "name": item?.name,
          "price": method?.method === 'stripe' ? 0 : item?.price,
          "weight": item?.weight,
        })),
      };

      const response = await fetch(api, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': `${import.meta.env.VITE_SWFTBOX_API_KEY}`,
        },
        body: JSON.stringify(body),
      });
      const data = await response.json();

      if (response.ok) {
        data.data.map((item: any) =>
          updateOrderWithTracking(item?.reference, item?.swftboxTracking, user?.authToken)
        );
      }
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Error creating shipping order');
    }
  };

  async function createOrder(method: any, address: ShippingAddress, items: any[]) {
    const api = `${import.meta.env.VITE_API_URL}/orders`;
    const body = {
      "payment_method": method.method,
      "payment_method_title": method.methodTitle,
      "status": method.method === 'stripe' ? 'completed' : 'completed',
      "currency": currentCurrency.code,
      ...(method.method === 'stripe' && { transaction_id: method.transaction_id }),
      customer_id: user?.id,
      "billing": {
        "first_name": user?.name,
        "last_name": user?.name,
        "address_1": user?.addressLine1,
        "address_2": user?.addressLine2,
        "city": user?.city,
        "country": user?.country,
        "email": user?.email,
        "phone": user?.mobile ? user?.mobile : '0000000000'
      },
      "shipping": {
        "first_name": address.name,
        "last_name": address.name,
        "address_1": address.addressLine1,
        "address_2": address.addressLine2,
        "city": address.city,
        "country": address.country,
        "phone": address.phone
      },
      "line_items": items.map((item) => ({
        "product_id": item.id,
        "quantity": item.quantity,
      })),
      "shipping_lines": [
        {
          "method_id": "shipping",
          "method_title": "Shipping",
          "total": String(shippingCost + serviceFee)
        }
      ]
    };

    const response = await fetch(api, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`,
      },
      body: JSON.stringify(body),
    });

    return response;
  }

  const onPaymentSuccess = async (method: any) => {
    setPaymentLoading(true);
    try {
      const response = await createOrder(method, address, items);
      if (response.ok) {
        const data = await response.json();
        setOrderData(response);

        if (address?.isInternational && isLTA) {
          notifyAdminForLTAInternational(data?.id);
          setPaymentLoading(false);
          clearCart();
          setOrderNumber(data?.id);
          setShowSuccessModal(true);
        } else if (isLTA) {
          notifyAdminForLTA(data?.id);
          setPaymentLoading(false);
          clearCart();
          setOrderNumber(data?.id);
          setShowSuccessModal(true);
        } else {
          shippingOrder(data, method);
        }
      } else {
        setPaymentLoading(false);
        toast.error('Error creating order');
      }
    } catch (error) {
      console.error('Error creating order:', error);
      setPaymentLoading(false);
      toast.error('Error creating order');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      toast.error('Stripe has not been initialized');
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      toast.error('Card element not found');
      return;
    }

    if (isLTA) {
      localStorage.setItem('isLTA', 'true');
    }

    setIsProcessing(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_CUSTOM_SERVER_URL}/stripe/create-payment-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount: Math.round(totalBill * 100), currency: currentCurrency.code }),
      });

      const { clientSecret } = await response.json();

      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (error) {
        console.error('Stripe error:', error);
        setPaymentError(error.message);
        setShowDeclinedModal(true);
        return;
      }

      onPaymentSuccess({
        method: 'stripe',
        methodTitle: 'stripe',
        transaction_id: clientSecret
      });
    } catch (error: any) {
      console.error('Payment error:', error);
      setPaymentError(error.message || 'Payment failed. Please try again.');
      setShowDeclinedModal(true);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    navigate('/');
  };

  const handleDeclinedModalClose = () => {
    setShowDeclinedModal(false);
    setPaymentError(undefined);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className='col-span-8'>
          <ShippingSection
            onShippingCostChange={setShippingCost}
            onPaymentSuccess={onPaymentSuccess}
            totalBill={totalBill}
            address={address}
            setAddress={setAddress}
            paymentLoading={paymentLoading}
            isProcessing={isProcessing}
            setIsProcessing={setIsProcessing}
            handleSubmit={handleSubmit}
          />
        </div>

        <div className='col-span-4'>
          <OrderSummary
            items={items}
            subtotal={total}
            serviceFee={serviceFee}
            totalBill={totalBill}
            shippingCost={shippingCost}
          />
        </div>
      </div>

      <PaymentSuccessModal
        isOpen={showSuccessModal}
        onClose={handleSuccessModalClose}
        orderNumber={orderNumber}
      />

      <PaymentDeclinedModal
        isOpen={showDeclinedModal}
        onClose={handleDeclinedModalClose}
        error={paymentError}
      />
    </div>
  );
}