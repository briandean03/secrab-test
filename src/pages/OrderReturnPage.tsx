import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReturnForm from '../components/returns/ReturnForm';
import { ReturnRequest } from '../types/return';
import toast from 'react-hot-toast';

export default function OrderReturnPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const userToken = localStorage.getItem('token');
  const swftboxTracking = new URLSearchParams(window.location.search).get('swftboxTracking');

  const handleSubmit = async (returnData: ReturnRequest) => {
    setIsSubmitting(true);
  try {
    const formData = new FormData();
    formData.append('order_id', returnData.orderId);
    formData.append('reason', returnData.reason);
    // Append multiple images
    returnData.images.forEach((image, index) => {
      formData.append('return_images[]', image);
    });
    // Send the request
    const response = await fetch(`${import.meta.env.VITE_API_URL}/return-request`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`,
      },
      body: formData,
    });
    const swftboxOrderCancel = await fetch(`${import.meta.env.VITE_SWFTBOX_API}/orders/${swftboxTracking}/cancel`, {
      method: 'POST',
       headers: {
       'x-api-key': `${import.meta.env.VITE_SWFTBOX_API_KEY}`,
      },
    });
    const data = await response.json();

    if (response.ok && swftboxOrderCancel.ok) {
      toast.success(data.message || 'Return request submitted successfully');
      navigate(`/order/${orderId}`);
    } else {
      console.error('Error response from API:', data);
      toast.error(data.message || 'Failed to submit return request');
    }
  } catch (error) {
    console.error('Error submitting return request:', error);
    toast.error('Failed to submit return request');
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Return Request
      </h1>
      <ReturnForm
        orderId={orderId!}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}