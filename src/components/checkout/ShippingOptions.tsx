import { LuTruck,LuClock,LuShield } from "react-icons/lu";
import { formatCurrency } from '../../utils/format';
import { useEffect, useState } from 'react';

interface ShippingRate {
  id: string;
  service: string;
  price: number;
  estimatedDays: string;
  provider: string;
  active?: boolean;
}

interface Props {
  rates: ShippingRate[];
  selectedRate: string | null;
  onSelect: (rateId: string) => void;
}

export default function ShippingOptions({ rates, selectedRate, onSelect }: Props) {



  if (!rates.length) {
    return (
      <div className="text-center py-4 text-gray-500">
        Please enter your delivery address to view shipping options
      </div>
    );
  }

  return (
    <div className="space-y-3">
     {rates.map((rate) => (
        <label
          key={rate.id}
         className={`flex items-center justify-between p-4 border rounded-lg  transition-colors
          ${!rate.active ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer opacity-100' }
           ${
            selectedRate === rate.id
              ? 'border-[#40E0D0] bg-[#40E0D0]/5'
              : 'border-gray-200 hover:border-[#40E0D0]'
          }`}
        >
          <div className="flex items-center">
            <input
              type="radio"
              name="shipping"
              value={rate.id}
              checked={selectedRate === rate.id}
              onChange={() => rate.active && onSelect(rate.id)}
              className="h-4 w-4 text-[#40E0D0] focus:ring-[#40E0D0]"
            />
            <div className="ml-4">
              <div className="font-medium text-gray-900 dark:text-white flex items-center">
                {rate.service}
                <span className="ml-2 text-xs text-gray-500">by {rate.provider}</span>
              </div>
              <div className="flex items-center text-sm text-gray-500 space-x-4">
                <span className="flex items-center">
                  <LuClock className="h-4 w-4 mr-1" />
                  {rate.estimatedDays}
                </span>
                <span className="flex items-center">
                  <LuShield className="h-4 w-4 mr-1" />
                  Insured Delivery
                </span>
              </div>
            </div>
         </div>
         {
           rate.active && (
             <div className="text-lg font-medium text-gray-900 dark:text-white">
              {formatCurrency(rate.price)}
            </div>
           )
         }

        </label>
      ))}
    </div>
  );
}