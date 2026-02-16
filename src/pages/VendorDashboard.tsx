import { useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import VendorStats from '../components/vendor/VendorStats';

import PartsList from '../components/vendor/PartsList';
import AddPartModal from '../components/vendor/AddPartModal';
import { useQuery } from 'react-query';
import { fetchVendorParts, fetchVendorSalesOverview, fetchVendorSummary } from '../utils/api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import VendorProfile from '../components/vendor/VendorProfile';
import { useNavigate } from 'react-router-dom';

// TODO: Replace with actual vendor data from auth/API
const VENDOR_DATA = {
  id: 'V1001',
  name: 'AutoParts Premium',
  address: 'Shop 123, Auto Parts Market\nAl Qusais Industrial Area 3\nDubai, UAE',
  location: {
    lat: 25.2854,
    lng: 55.3722
  }
};

export default function VendorDashboard() {

  const navigate = useNavigate();
  const vendorData = JSON.parse(localStorage.getItem('vendorUserData') || '{}');
  if (!vendorData?.authToken) {
    navigate('/vendor/login');
  }


  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 20; // Number of items per page

  const { data, isLoading, isFetching } = useQuery(
    ['vendor-parts', VENDOR_DATA.id, currentPage],
    () => fetchVendorParts(currentPage, perPage)
  );
  const { data: summary } = useQuery(
    ['vendor-summary', VENDOR_DATA.id],
    () => fetchVendorSummary()
  );
  const { data: salesOverview } = useQuery(
    ['vendor-sales-overview', VENDOR_DATA.id],
    () => fetchVendorSalesOverview()
  );
  const { parts, totalPages, totalItems } = data || { parts: [], totalPages: 1, totalItems: 0 };

  const vendorStats = {
    totalParts: totalItems,
    totalRevenue: summary?.sales,
    monthlyRevenue: salesOverview?.total_sales,
    pendingOrders: summary?.orders_count['wc-pending'],
  }




  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prevPage) => prevPage - 1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Vendor Dashboard</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#40E0D0] hover:bg-[#20B2AA]"
        >
          <LuPlus className="h-5 w-5 mr-2" />
          Add New Part
        </button>
      </div>

      <VendorProfile vendor={vendorData} />
      <VendorStats vendorStats={vendorStats} />

      {(isLoading || isFetching) ? (
        <LoadingSpinner />
      ) : (
        <PartsList parts={parts} />
      )}

      {

        (parts.length > 0 || totalPages > 1 || !isLoading || !isFetching ) && (
          <div className="flex justify-between items-center mt-4">
        <button
          onClick={handlePreviousPage}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-200 rounded-md disabled:opacity-50"
        >
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-200 rounded-md disabled:opacity-50"
        >
          Next
        </button>
      </div>
        )
     }

      {isAddModalOpen && (
        <AddPartModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
        />
      )}
    </div>
  );
}