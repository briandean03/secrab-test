import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { LuArrowLeft, LuLoader, LuLoaderCircle } from 'react-icons/lu';
import { fetchSingleOrder, fetchUserOrders } from '../services/api/orders';
import { fetchShippingStatus } from '../services/api/shipping';
import { Order } from '../types/order';
import { ShippingTimeline as ShippingTimelineType } from '../types/shipping';
import OrderItems from '../components/orders/OrderItems';
import ShippingTimeline from '../components/shipping/ShippingTimeline';
import OrderStatusBadge from '../components/orders/OrderStatusBadge';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';
import { useQuery } from 'react-query';
import { fetchOrderById, fetchProductById } from '../utils/api';
import { productWarranty } from '../components/marketplace/ProductCard';

export default function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [shipping, setShipping] = useState<ShippingTimelineType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const productId = order?.items[0]?.product_id || 0
  console.log("productId",productId)
  const [cancelLoading, setCancelLoading] = useState(false)
  const { data: product, isLoading: productLoading } = useQuery(
    ['product', productId],
    () => productId ? fetchProductById(productId.toString()) : Promise.resolve(null),
    { enabled: !!productId }
  );
console.log('orderData',order)
  // const productWarranty = parseInt((product?.tags?.find(tag => tag.slug === '3-days-warranty')?.name.split(' ')[0] || '0').toString(), 10);
  const isWarrantyValid = () => {
    const deliveredDate = new Date(shipping?.timeline.find(item => item.code === "DELIVERED_SUCCESS")?.timestamp || Date.now());

    const startDate = new Date(order?.date || Date.now());
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + Number(productWarranty(product?.tags)));
    const remainingDays = Math.floor((endDate.getTime() - deliveredDate.getTime()) / (1000 * 60 * 60 * 24));
    return remainingDays < Number(productWarranty(product?.tags));
  }

  useEffect(() => {
    const loadOrderDetails = async () => {
      try {
        const orders = await fetchSingleOrder({ orderId: id || '' });


        if (!orders) {
          throw new Error('Order not found');
        }

        setOrder(orders);

        if (orders?.trackingNumber == 'No tracking') {

          setShipping(null);
        } else {
             const shippingData = await fetchShippingStatus(orders?.trackingNumber);

          setShipping(shippingData);
        }
      } catch (err) {
        setError('Failed to load order details');
      } finally {
        setIsLoading(false);
      }
    };

    loadOrderDetails();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LuLoader className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">{error || 'Order not found'}</p>
        <Link to="/orders" className="mt-4 text-indigo-600 hover:text-indigo-500">
          Return to Orders
        </Link>
      </div>
    );
  }

  const cancelOrder = async (orderId: any) => {
    try {

      setCancelLoading(true)
      const response = await fetch(`${import.meta.env.VITE_API_URL}/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          Authorization: `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'cancelled' }),
      });


      const swftboxOrderCancel = await fetch(`${import.meta.env.VITE_SWFTBOX_API}/orders/${shipping?.trackingNumber}/cancel`, {
        method: 'POST',
        headers: {
          'x-api-key': `${import.meta.env.VITE_SWFTBOX_API_KEY}`,
        },
      });

      try {

        if (response.ok && swftboxOrderCancel.ok) {
          toast.success('Order cancel successfully')
          navigate('/orders')
          setCancelLoading(false)
        } else {
          setCancelLoading(false)
          toast.error('Order cancel successfully')
        }
      } catch (jsonError) {

      }
    } catch (error) {
      console.error('Error cancelling order:', error);
      toast.error('An error occurred while cancelling the order.');
    }
  };




  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link
          to="/orders"
          className="inline-flex items-center text-indigo-600 hover:text-indigo-500"
        >
          <LuArrowLeft className="h-5 w-5 mr-2" />
          Back to Orders
        </Link>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">
            Order #{order.orderNumber}
          </h1>
          <OrderStatusBadge status={order.status} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <OrderItems items={order.items}  total={order.total}/>
        {shipping && <ShippingTimeline timeline={shipping} />}
      </div>
      {isWarrantyValid() ? (
        !(order?.status === "refunded" || order?.status === "cancelled" || order?.status === "failed") ? (
          <div className="flex justify-end mt-4">
            {shipping?.state === "REQUESTED" || shipping?.state === "ASSIGNED" ? (
              <button
                onClick={() => cancelOrder(order.orderNumber)}
                className={`${cancelLoading ? "bg-gray-500 cursor-not-allowed" : "bg-red-500 hover:bg-red-600 cursor-pointer"} text-white px-4 py-2 rounded-md transition-all duration-200 transform hover:scale-105`}
              >
                {cancelLoading ? <div className="flex items-center justify-center"><LuLoaderCircle className="h-5 w-5 animate-spin text-white" /> <span className="ml-2">Cancelling Order</span></div> : "Cancel Order"}
              </button>
            ) : (
              <div className="flex justify-end mt-4">
                <Link
                  to={`/order/${order.orderNumber}/return?swftboxTracking=${shipping?.trackingNumber}`}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-all duration-200 transform hover:scale-105"
                >
                  Refund Order
                </Link>
              </div>
            )}
          </div>
        ) : null
      ) :
        <div className="flex justify-end mt-4">
          <p className="text-red-500">Warranty Period is exceed, we are sorry that your product is no longer refundable.</p>
        </div>

      }

      {/* <button
        onClick={() => cancelOrder(order.orderNumber)}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-all duration-200 transform hover:scale-105"
      >
        Cancel Order
      </button> */}

    </div>
  );
}