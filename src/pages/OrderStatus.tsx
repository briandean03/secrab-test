import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DeliveryOrder } from '../types/delivery';
import DeliveryTimeline from '../components/delivery/DeliveryTimeline';
import ReturnButton from '../components/delivery/ReturnButton';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { swftboxService } from '../services/swftbox';
import { Part } from '../types';
import { sampleParts } from '../utils/mockData';

export default function OrderStatus() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<DeliveryOrder | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [orderItems, setOrderItems] = useState<Part[]>([]);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const orderData = await swftboxService.getOrderStatus(orderId!);
        setOrder(orderData);
        // For demo purposes, we're using sample parts
        setOrderItems(sampleParts.slice(0, 2));
      } catch (error) {
        console.error('Failed to fetch order:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!order) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Order Not Found
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          The order you're looking for doesn't exist or has been removed.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Order Details
      </h1>

      <div className="space-y-6">
        <DeliveryTimeline order={order} />

        {order.status === 'DELIVERED' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Order Items
            </h2>
            <div className="space-y-4">
              {orderItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-500">SKU: {item.sku}</p>
                    </div>
                  </div>
                  <ReturnButton
                    product={item}
                    orderDate={order.timing.expectedDropDateEnd}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}