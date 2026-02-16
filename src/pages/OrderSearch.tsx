import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

// ... existing imports ...

const OrderSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([
    { id: 1, name: 'Order 1' },
    { id: 2, name: 'Order 2' },
  ]);
  const [iframeUrl, setIframeUrl] = useState<string | null>('');
  const filteredOrders = orders.filter(order =>
    order.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const getOrdersStatus = async (event: React.FormEvent) => {
    setLoading(true);
    event.preventDefault();
    setLoading(false);
    setIframeUrl(`https://staging.track.swftbox.com/${searchTerm}`);
  };
  return (
    <div className="max-w-2xl mx-auto p-4">
      <form onSubmit={getOrdersStatus} className="flex items-center mb-4">
        <input
          type="text"
          placeholder="Search orders..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow p-2 border border-gray-300 rounded"
        />
        <button
          type="submit"
          className="ml-2 p-2 bg-blue-500 text-white rounded"
        >
          {loading ? 'Loading...' : 'Search'}
        </button>
      </form>
      {/* <ul className="space-y-2">
        {filteredOrders.map(order => (
          <li key={order.id} className="p-4 border border-gray-200 rounded shadow-sm">
            {order.name}
          </li>
        ))}
      </ul> */}
      {iframeUrl && (
        <iframe
          src={iframeUrl}
          title="Order Status"
          className="w-full h-[80vh] mt-4 border border-gray-300"
        />
      )}
    </div>
  );
};

// ... existing code ...

export default OrderSearch;
