import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { LuLoaderCircle, LuX } from 'react-icons/lu';
import { useParams, useSearchParams } from 'react-router-dom';
const InfoCard = ({ label, value }: { label: string, value: string }) => {
  return (
    <div className='border border-gray-300 p-4 rounded-md w-full'>
      <h3 className='text-2xl text-gray-800 dark:text-gray-100 font-bold mb-4'>{label}</h3>
      {
        value.map((item, index) => (
          <div key={index} className='flex justify-between items-center'>
            <h3>{item.label}</h3>
            <p>{item.value}</p>
          </div>
        ))
      }
    </div>
  )
}
const Order = () => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const { orderId } = useParams();
  const [searchParams] = useSearchParams();
  const tracking = searchParams.get('tracking');
  const iframeUrl = `https://staging.track.swftbox.com/${tracking}`;
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/orders/${orderId}`, {
        headers: {
          Authorization: `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`,
        }
      });
      setOrder(response.data);
      setLoading(false);
    }
    fetchOrder();
  }, [orderId]);

  if (loading) {
    return <div className="flex justify-center items-center min-h-[calc(100vh-478px)]">
      <LuLoaderCircle className="h-20 w-20 animate-spin" />
    </div>
  }

  const orderData = [
    {
      label: "Order ID",
      value: orderId
    },
    {
      label: "Tracking",
      value: tracking
    },

    {
      label: "Total",
      value: order.total
    },
    {
      label: "Payment Method",
      value: order.payment_method_title
    },
    {
      label: "Payment Status",
      value: order.payment_status
    },
    {
      label: "Order Date",
      value: order.date_created
    }
  ]
  const billerInfo = [
    {
      label: "Name",
      value: order?.billing.first_name
    },

    {
      label: "Email",
      value: order?.billing.email
    },
    {
      label: "Phone",
      value: order?.billing.phone
    }
  ]
  const shippingInfo = [
    {
      label: "Name",
      value: order?.shipping.first_name
    },
    {
      label: "Address",
      value: order?.shipping.address_1
    },
    {
      label: "City",
      value: order?.shipping.city
    },
    {
      label: "State",
      value: order?.shipping.state
    },
    {
      label: "Zip",
      value: order?.shipping.postcode
    },
    {
      label: "Country",
      value: order?.shipping.country
    },
    {
      label: "Phone",
      value: order?.shipping.phone
    }
  ]

  const handleCancelClick = () => {
    setShowModal(true);
  };

  const handleConfirmCancel = () => {
    // Logic to cancel the order
    setShowModal(false);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <div>

      <div>
        <div className='w-full mb-4'>
          <InfoCard label="Order Information" value={orderData} />
        </div>
        <div className='flex w-full gap-4 flex-col'>
          <InfoCard label="Billing Information" value={billerInfo} />
          <InfoCard label="Shipping Information" value={shippingInfo} />
        </div>

        <div className='flex w-full gap-4 flex-col my-4 border border-gray-300 p-4 rounded-md'>
          <h3 className='text-2xl text-gray-800 dark:text-gray-100 font-bold mb-4'>Items</h3>
          {
            order?.line_items.map((item, index) => (
              <div key={index} className='flex justify-between items-start'>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.quantity} x {item.price} {order.currency_symbol}</p>
                </div>
                <img src={item.image.src} alt={item.name} className="max-w-[100px] w-full h-[100px] object-cover rounded-md" />
              </div>
            ))
          }

        </div>

        <div className='flex justify-end'>
          <button
            onClick={handleCancelClick}
            className='flex items-center justify-center max-w-[200px] w-full p-2 rounded-md h-10 bg-red-500 text-white text-lg'
          >
            <LuX className='text-2xl mr-2' />
            Cancel Order
          </button>
        </div>

        {showModal && (
          <div className='fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center transition-opacity duration-300 ease-in-out z-50'>
            <div className={`bg-white p-6 rounded-md transform transition-transform duration-300 ease-in-out ${showModal ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
              <h2 className='text-xl mb-4'>Are you sure you want to cancel the order?</h2>
              <div className='flex justify-end gap-4'>
                <button
                  onClick={handleConfirmCancel}
                  className='bg-red-500 text-white px-4 py-2 rounded-md'
                >
                  Confirm
                </button>
                <button
                  onClick={handleCloseModal}
                  className='bg-gray-300 px-4 py-2 rounded-md'
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {order && tracking && (
          <>
            <div className='w-full mb-4'>
              <h3 className='text-2xl text-gray-800 dark:text-gray-100 font-bold mb-4'>Order Status</h3>
            </div>
            <iframe
              src={iframeUrl}
              title="Order Status"
              className="w-full h-[650px] mt-4"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Order;