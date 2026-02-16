import { useState } from 'react';
import { LuRefreshCw } from 'react-icons/lu';
import { Part } from '../../types';
import ReturnModal from '../returns/ReturnModal';

interface Props {
  product: Part;
  orderDate: string;
}

export default function ReturnButton({ product, orderDate }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="inline-flex items-center px-4 py-2 border border-[#40E0D0] text-sm font-medium rounded-md text-[#40E0D0] hover:bg-[#40E0D0]/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#40E0D0]"
      >
        <LuRefreshCw className="h-4 w-4 mr-2" />
        Return Item
      </button>

      <ReturnModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={product}
        orderDate={orderDate}
      />
    </>
  );
}