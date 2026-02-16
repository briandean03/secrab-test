import { OrderItem } from '../../types/order';
import { formatCurrency } from '../../utils/format';

interface Props {
  items: OrderItem[];
  total: number;
}

export default function OrderItems({ items,total }: Props) {

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Order Items</h3>
      </div>
      <div className="divide-y divide-gray-200">
        {items.map((item) => (
          <div key={item.id} className="px-6 py-4 flex items-center">
            <div className="flex-1">
              <h4 className="text-sm font-medium text-gray-900">{item.name}</h4>
              <p className="text-sm text-gray-500">SKU: {item.sku}</p>
              <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
            </div>
            <div className="text-sm font-medium text-gray-900">
              {formatCurrency(item.total)}
            </div>
          </div>
        ))}
      </div>
      <div className="px-6 py-4 bg-gray-50">
        <div className="flex justify-between text-sm font-medium">
          <span>Total</span>
          {/* <span>{formatCurrency(items.reduce((sum, item) => sum + item.total, 0))}</span> */}
          <span>{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}