import { useQuery } from 'react-query';
import { LuPackage, LuDollarSign, LuTrendingUp, LuShoppingCart } from 'react-icons/lu';
import { fetchVendorStats } from '../../utils/api';

interface Props {
  vendorStats: any;
}

export default function VendorStats({ vendorStats }: Props) {


  const defaultStats = {
    totalParts: 0,
    totalRevenue: 0,
    monthlyRevenue: 0,
    pendingOrders: 0,
  };

    const { totalParts, totalRevenue, monthlyRevenue, pendingOrders } = vendorStats || defaultStats;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex items-center">
          <div className="p-2 bg-blue-100 rounded-lg">
            <LuPackage className="h-6 w-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Total Parts</p>
            <p className="text-2xl font-semibold text-gray-900">{totalParts}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex items-center">
          <div className="p-2 bg-green-100 rounded-lg">
            <LuDollarSign className="h-6 w-6 text-green-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Total Revenue</p>
            <p className="text-2xl font-semibold text-gray-900">${totalRevenue}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex items-center">
          <div className="p-2 bg-purple-100 rounded-lg">
            <LuTrendingUp className="h-6 w-6 text-purple-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
            <p className="text-2xl font-semibold text-gray-900">${monthlyRevenue}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex items-center">
          <div className="p-2 bg-orange-100 rounded-lg">
            <LuShoppingCart className="h-6 w-6 text-orange-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Pending Orders</p>
            <p className="text-2xl font-semibold text-gray-900">{pendingOrders}</p>
          </div>
        </div>
      </div>
    </div>
  );
}