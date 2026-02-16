import React, { useState, useEffect } from 'react';
import { LuCircleUser, LuCreditCard, LuHeart, LuMapPin, LuPencil, LuSettings, LuShoppingBag, LuStar, LuX, LuTrash2, LuLoaderCircle, LuExternalLink, LuPlus } from 'react-icons/lu';
import { useAuth } from '../hooks/useAuth';
import { useWishlist } from '../context/WishlistContext';
import { useDeliveryAddress } from '../hooks/useDeliveryAddress';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/format';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import OrderStatusBadge from '../components/orders/OrderStatusBadge';
import AddCardModal from '../components/payment/AddCardModal';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [orders, setOrders] = useState([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [isLoadingPaymentMethods, setIsLoadingPaymentMethods] = useState(false);
  const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);
  const { user } = useAuth();
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');
  const { wishlist, removeFromWishlist } = useWishlist();
  const { setAddress: setDeliveryAddress } = useDeliveryAddress();

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user?.id) return;
      
      setIsLoadingOrders(true);
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/orders?customer=${user.id}`, {
          headers: {
            'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) throw new Error('Failed to fetch orders');
        
        const data = await response.json();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
        toast.error('Failed to load orders');
      } finally {
        setIsLoadingOrders(false);
      }
    };

    if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab, user?.id]);

  const fetchPaymentMethods = async () => {
    if (!user?.id) return;
    
    setIsLoadingPaymentMethods(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/payment-methods`, {
        headers: {
          'Authorization': `Bearer ${user.authToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch payment methods');
      }
      
      const data = await response.json();
      setPaymentMethods(data);
    } catch (error) {
      console.error('Error fetching payment methods:', error);
      setPaymentMethods([]);
      throw error;
    } finally {
      setIsLoadingPaymentMethods(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'payment' && user?.id) {
      fetchPaymentMethods().catch(error => {
        toast.error(error.message || 'Failed to load payment methods');
      });
    }
  }, [activeTab, user?.id]);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: userData?.meta?.mobile || '',
    email: user?.email || '',
    city: userData?.meta?.city || '',
    area: userData?.meta?.area || '',
    street: userData?.meta?.street || '',
    building_name_number: userData?.meta?.building_name_number || '',
    apartment_office_number: userData?.meta?.apartment_office_number || '',
    landmark: userData?.meta?.landmark || '',
    additional_address_details: userData?.meta?.additional_address_details || '',
  });

  const tabs = [
    {
      label: 'Personal Information',
      icon: <LuCircleUser />,
      value: 'personal',
    },
    {
      label: 'Address',
      icon: <LuMapPin />,
      value: 'address',
    },
    {
      label: 'Payment Methods',
      icon: <LuCreditCard />,
      value: 'payment',
    },
    {
      label: 'Orders',
      icon: <LuShoppingBag />,
      value: 'orders',
    },
    {
      label: 'Wishlist',
      icon: <LuHeart />,
      value: 'wishlist',
    },
    {
      label: 'Reviews',
      icon: <LuStar />,
      value: 'reviews',
    },
    {
      label: 'Settings',
      icon: <LuSettings />,
      value: 'settings',
    }
  ];

  const personalInfo = [
    {
      label: 'Name',
      name: 'name',
      value: formData.name,
      type: 'text',
    },
    {
      label: 'Phone',
      name: 'phone',
      value: formData.phone,
      type: 'tel',
    },
    {
      label: 'Email',
      name: 'email',
      value: formData.email,
      type: 'email',
    }
  ];

  const addressInfo = [
    {
      label: 'City',
      name: 'city',
      value: formData.city,
      type: 'text',
    },
    {
      label: 'Area',
      name: 'area',
      value: formData.area,
      type: 'text',
    },
    {
      label: 'Street',
      name: 'street',
      value: formData.street,
      type: 'text',
    },
    {
      label: 'Building Name/Number',
      name: 'building_name_number',
      value: formData.building_name_number,
      type: 'text',
    },
    {
      label: 'Apartment/Office Number',
      name: 'apartment_office_number',
      value: formData.apartment_office_number,
      type: 'text',
    },
    {
      label: 'Additional Address Details',
      name: 'additional_address_details',
      value: formData.additional_address_details,
      type: 'text',
    },
    {
      label: 'Landmark',
      name: 'landmark',
      value: formData.landmark,
      type: 'text',
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (['street', 'building_name_number', 'apartment_office_number', 'landmark'].includes(name)) {
      setDeliveryAddress({
        street: name === 'street' ? value : formData.street,
        building: name === 'building_name_number' ? value : formData.building_name_number,
        addressLine1: name === 'apartment_office_number' ? value : formData.apartment_office_number,
        landMark: name === 'landmark' ? value : formData.landmark,
      });
    }
  };

  const updateUserProfile = async (updatedData) => {
    try {
      const token = user?.authToken;
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/wp-json/wp/v2/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updatedData),
      });

      if (response.ok) {
        const updatedUser = await response.json();
        localStorage.setItem('userData', JSON.stringify(updatedUser));
        toast.success('Profile updated successfully');
        setIsEditing(false);
      } else {
        const errorData = await response.json();
        toast.error(`Failed to update profile: ${errorData.message}`);
      }
    } catch (error) {
      toast.error('Network error. Please try again.');
      console.error('Error updating profile:', error);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updatedData = {
        username: formData.email,
        email: formData.email,
        first_name: formData.name.split(' ')[0],
        last_name: formData.name.split(' ').slice(1).join(' '),
        meta: {
          mobile: formData.phone,
          street: formData.street,
          city: formData.city,
          country: user?.country,
          building_name_number: formData.building_name_number,
          apartment_office_number: formData.apartment_office_number,
          apartment: formData.apartment,
          landmark: formData.landmark,
          area: formData.area,
          additional_address_details: formData.additional_address_details,
        },
      };

      await updateUserProfile(updatedData);
    } catch (error) {
      toast.error('Failed to update profile');
      console.error('Error updating profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const InfoCard = ({ info }: { info: { label: string; name: string; value: string; type: string } }) => {
    return (
      <div className='grid grid-cols-12 gap-4 py-2'>
        <div className='col-span-4 text-gray-600'>
          {info.label}
        </div>
        <div className='col-span-8'>
          {isEditing ? (
            <input
              type={info.type}
              name={info.name}
              value={info.value}
              onChange={handleInputChange}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#40E0D0] focus:ring-[#40E0D0]"
            />
          ) : (
            <span className="text-gray-900">{info.value || 'Not provided'}</span>
          )}
        </div>
      </div>
    );
  };

  const PersonalInformation = () => {
    return (
      <div className='flex flex-col divide-y'>
        {personalInfo.map((info) => (
          <InfoCard key={info.label} info={info} />
        ))}
      </div>
    );
  };

  const Address = () => {
    return (
      <div className='flex flex-col divide-y'>
        {addressInfo.map((info) => (
          <InfoCard key={info.label} info={info} />
        ))}
      </div>
    );
  };

  const PaymentMethods = () => {
    if (isLoadingPaymentMethods) {
      return (
        <div className="flex justify-center items-center py-8">
          <LuLoaderCircle className="h-8 w-8 animate-spin text-[#40E0D0]" />
        </div>
      );
    }

    const handleAddCard = () => {
      setIsAddCardModalOpen(true);
    };

    const handleCardAdded = () => {
      // Refresh payment methods
      if (activeTab === 'payment' && user?.id) {
        fetchPaymentMethods().catch(error => {
          toast.error(error.message || 'Failed to refresh payment methods');
        });
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Saved Payment Methods</h3>
          <button
            onClick={handleAddCard}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-[#40E0D0] hover:bg-[#20B2AA]"
          >
            <LuPlus className="h-5 w-5 mr-2" />
            Add New Card
          </button>
        </div>

        <div className="grid gap-4">
          {/* Default Payment Method */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-12 bg-gray-200 rounded flex items-center justify-center">
                  <LuCreditCard className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Cash on Delivery</p>
                  <p className="text-sm text-gray-500">Default payment method</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-[#40E0D0]/10 text-[#40E0D0] text-sm font-medium rounded-full">
                Default
              </span>
            </div>
          </div>

          {/* Card Payment */}
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-12 bg-gray-800 rounded flex items-center justify-center">
                  <LuCreditCard className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Card on Delivery</p>
                  <p className="text-sm text-gray-500">Pay by card at delivery</p>
                </div>
              </div>
              <button
                onClick={() => toast.success('Coming soon!')}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Set as default
              </button>
            </div>
          </div>

          {/* Saved Cards */}
          {paymentMethods.map((method: any) => (
            <div key={method.id} className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-12 bg-gray-800 rounded flex items-center justify-center">
                    <LuCreditCard className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      •••• •••• •••• {method.last4}
                    </p>
                    <p className="text-sm text-gray-500">
                      Expires {method.exp_month}/{method.exp_year}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    // Handle delete card
                    toast.success('Coming soon!');
                  }}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t pt-6">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Payment Security</h4>
          <p className="text-sm text-gray-500">
            Your payment information is securely processed and never stored on our servers.
            All transactions are protected with industry-standard encryption.
          </p>
        </div>

        <AddCardModal
          isOpen={isAddCardModalOpen}
          onClose={() => setIsAddCardModalOpen(false)}
          onSuccess={handleCardAdded}
        />
      </div>
    );
  };

  const Orders = () => {
    if (isLoadingOrders) {
      return (
        <div className="flex justify-center items-center py-8">
          <LuLoaderCircle className="h-8 w-8 animate-spin text-[#40E0D0]" />
        </div>
      );
    }

    if (!orders.length) {
      return (
        <div className="text-center py-8">
          <LuShoppingBag className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No orders yet</h3>
          <p className="mt-1 text-sm text-gray-500">
            Start shopping to see your orders here.
          </p>
          <Link
            to="/"
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#40E0D0] hover:bg-[#20B2AA]"
          >
            Browse Products
          </Link>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {orders.map((order: any) => (
          <div key={order.id} className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Order #{order.number}
                  </h3>
                  <OrderStatusBadge status={order.status} />
                </div>
                <p className="text-sm text-gray-500">
                  Placed on {format(new Date(order.date_created), 'MMM d, yyyy')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-medium text-gray-900">
                  {formatCurrency(Number(order.total))}
                </p>
                <Link
                  to={`/order/${order.id}`}
                  className="inline-flex items-center text-sm text-[#40E0D0] hover:text-[#20B2AA]"
                >
                  View Details
                  <LuExternalLink className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="mt-4 border-t pt-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Items</h4>
              <div className="space-y-2">
                {order.line_items.map((item: any) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="text-gray-900">
                      {formatCurrency(Number(item.total))}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const Wishlist = () => {
    if (wishlist.length === 0) {
      return (
        <div className="text-center py-8">
          <LuHeart className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No items in wishlist</h3>
          <p className="mt-1 text-sm text-gray-500">
            Start adding items to your wishlist while browsing the marketplace.
          </p>
          <Link
            to="/"
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#40E0D0] hover:bg-[#20B2AA]"
          >
            Browse Products
          </Link>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-4">
        {wishlist.map((item) => (
          <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
            <img
              src={item.images[0]?.src}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-md"
            />
            <div className="flex-1 min-w-0">
              <Link
                to={`/product/${item.id}`}
                className="text-gray-900 font-medium hover:text-[#40E0D0] transition-colors"
              >
                {item.name}
              </Link>
              <p className="text-sm text-gray-500">SKU: {item.sku}</p>
              <p className="text-[#40E0D0] font-medium">{formatCurrency(item.price)}</p>
            </div>
            <button
              onClick={() => removeFromWishlist(item.id)}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              title="Remove from wishlist"
            >
              <LuTrash2 className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return <PersonalInformation />;
      case 'address':
        return <Address />;
      case 'payment':
        return <PaymentMethods />;
      case 'orders':
        return <Orders />;
      case 'wishlist':
        return <Wishlist />;
      default:
        return <div className="text-gray-500 text-center py-4">Coming soon</div>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-medium py-8">Welcome <span className="text-gray-500">{user?.name || ''}</span></h1>
      <div className='grid grid-cols-12 gap-6'>
        {/* Tab Buttons */}
        <div className="col-span-4">
          <div className='flex flex-col gap-2 p-4 bg-white rounded-lg shadow-md border border-gray-200 h-full'>
            {tabs.map((tab) => (
              <button
                key={tab.value}
                className={`px-4 py-3 border rounded-lg flex items-center transition-all duration-200 ${
                  activeTab === tab.value
                    ? 'bg-[#40E0D0] text-white border-[#40E0D0]'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
                onClick={() => setActiveTab(tab.value)}
              >
                <span className='mr-3 text-xl'>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className='col-span-8'>
          <div className='bg-white rounded-lg shadow-md border border-gray-200 p-6 h-full'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-xl font-semibold text-gray-900'>
                {tabs.find(tab => tab.value === activeTab)?.label}
              </h2>
              {(activeTab === 'personal' || activeTab === 'address') && (
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className='text-[#40E0D0] hover:text-[#20B2AA] p-2 rounded-lg transition-colors'
                >
                  {isEditing ? <LuX size={20} /> : <LuPencil size={20} />}
                </button>
              )}
            </div>

            <div className='space-y-4'>
              {renderTabContent()}
            </div>

            {isEditing && (
              <div className='flex justify-end mt-6 pt-4 border-t'>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className='bg-[#40E0D0] hover:bg-[#20B2AA] text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed'
                >
                  {isSaving ? (
                    <>
                      <LuLoaderCircle className="animate-spin h-5 w-5" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Save Changes</span>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;