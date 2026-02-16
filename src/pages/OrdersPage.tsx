import { useState, useEffect, useCallback } from 'react';
import { LuSearch } from 'react-icons/lu';
import OrdersTable from '../components/orders/OrdersTable';
import OrdersTableSkeleton from '../components/orders/OrdersTableSkeleton';
import EmptyOrdersState from '../components/orders/EmptyOrdersState';
import OrdersError from '../components/orders/OrdersError';
import { fetchUserOrders } from '../services/api/orders';
import { Order } from '../types/order';
import { useAuth } from '../hooks/useAuth';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const loadOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchUserOrders({ customerId: user?.id });
      setOrders(data || []);
    } catch (err) {
      setError('Unable to load your orders. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const filteredOrders = orders.filter(order =>
    order.orderNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.items?.some(item =>
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="sm:flex sm:items-center sm:justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
        <div className="mt-4 sm:mt-0">
          <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LuSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search orders..."
              className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
            />
          </div>
        </div>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        {isLoading ? (
          <OrdersTableSkeleton />
        ) : error ? (
          <OrdersError message={error} onRetry={loadOrders} />
        ) : filteredOrders.length === 0 ? (
          <EmptyOrdersState
            message={searchTerm ? 'No orders match your search' : 'You have no orders yet'}
          />
        ) : (
          <OrdersTable orders={filteredOrders} />
        )}
      </div>
    </div>
  );
}