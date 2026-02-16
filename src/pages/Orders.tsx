import React, { useEffect, useState } from 'react';

import axios from 'axios';
import { useAuth } from '../hooks/useAuth';
import { LuLoaderCircle } from 'react-icons/lu';
import { Link, useNavigate } from 'react-router-dom';



const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth(); // Assuming useAuth provides an authToken
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/orders?customer=${user?.id}`, {
          headers: {
            Authorization: `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`, // Use the token if required
          },
        });
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (loading) {
    return <div className="flex justify-center items-center min-h-[calc(100vh-478px)]">
      <LuLoaderCircle className="h-20 w-20 animate-spin" />
    </div>;
  }
const columns = [
  { label: "Order ID", key: "id" },
  { label: "Items", key: "line_items", render: (value: any) => value.length },
  { label: "Status", key: "status" },
  { label: "Payment Method", key: "payment_method_title" },
  { label: "Total", key: "total" },
  {
    label: "Tracking",
    key: "id",
    render: (value: any, order: any) => (
      <button
        onClick={() => navigateToOrder(value, order.meta_data?.find((meta: any) => meta.key === 'swftboxTracking')?.value || 'No tracking')}
        className="bg-[#40E0D0] hover:bg-[#20B2AA] text-white px-2 py-1 rounded"
      >
        Details
      </button>
    ),
  },
  ];


  const navigateToOrder = (orderId: any, tracking: any) => {

    navigate(`/order/${orderId}?tracking=${tracking}`);
  };
  return (
    <div className='max-w-4xl mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold text-gray-900 dark:text-white mb-8'>Orders</h1>
      <div className='flex'>
        {columns.map((column) => (
          <div key={column.key} className='flex-1 font-bold'>
            {column.label}
          </div>
        ))}
      </div>
      {orders.map((order: any) => {
        const swftboxTracking = order.meta_data?.find(
          (meta: any) => meta.key === 'swftboxTracking'
        )?.value || 'No tracking';

        return (
          <div key={order.id} className='flex border border-gray-200 shadow-md p-4'>
            {columns.map((column) => (
              <div key={column.key} className='flex-1'>
                {column.render ? column.render(order[column.key], order) : order[column.key]}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default Orders;