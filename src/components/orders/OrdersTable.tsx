import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { LuExternalLink } from 'react-icons/lu';
import { Order } from '../../types/order';
import OrderStatusBadge from './OrderStatusBadge';
import { formatCurrency } from '../../utils/format';

interface Props {
  orders: Order[];
}

export default function OrdersTable({ orders }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Order Details
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Items
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Total
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">
                  #{order.orderNumber}
                </div>
                <div className="text-sm text-gray-500">
                  {format(new Date(order.date), 'MMM d, yyyy')}
                </div>
                {order.trackingNumber && (
                  <div className="text-sm text-gray-500">
                    Tracking: {order.trackingNumber}
                  </div>
                )}
              </td>
              <td className="px-6 py-4">
                <div className="text-sm text-gray-900">
                  {order.items.map((item) => (
                    <div key={item.id} className="mb-1">
                      {item.name} ({item.quantity}x)
                      <div className="text-xs text-gray-500">
                        SKU: {item.sku}
                      </div>
                    </div>
                  ))}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <OrderStatusBadge status={order.status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatCurrency(order.total)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <Link
                  to={`/order/${order.id}`}
                  className="text-indigo-600 hover:text-indigo-900 inline-flex items-center"
                >
                  View Details
                  <LuExternalLink className="ml-1 h-4 w-4" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}