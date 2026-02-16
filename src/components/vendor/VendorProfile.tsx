import { useState } from 'react';
import { LuMapPin, LuPencil, LuSave, LuX } from 'react-icons/lu';

interface VendorProfileProps {
  vendor: {
    id: string;
    company_name: string;
    address: string;
    contactName?: string;
    phone?: string;
    location: {
      lat: number;
      lng: number;
    };
  };
}

export default function VendorProfile({ vendor: initialVendor }: VendorProfileProps) {

  const [isEditing, setIsEditing] = useState(false);
  const [vendor, setVendor] = useState({
    ...initialVendor,
    contactName: initialVendor.first_name + ' ' + initialVendor.last_name || '',
    phone: initialVendor.phone || '',
    location: {
      lat: initialVendor?.address?.street_2?.split(',')[0].trim(),
      lng: initialVendor?.address?.street_2?.split(',')[1].trim()
    },
    address: initialVendor?.address?.street_1 + ' ' + initialVendor?.address?.street_2 + ' ' + initialVendor?.address?.city + ' ' + initialVendor?.address?.state + ' '  + initialVendor?.address?.country,
  });
  const handleSave = () => {
    // Here you would typically make an API call to update the vendor details
    setIsEditing(false);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <div className="flex justify-end">
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            <LuPencil className="h-5 w-5" />
          </button>
        ) : (
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="text-green-600 hover:text-green-700"
            >
              <LuSave className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="text-red-600 hover:text-red-700"
            >
              <LuX className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-5 gap-4">
          <div className="col-span-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Vendor ID
            </label>
            <input
              type="text"
              value={vendor?.id}
              disabled
              maxLength={20}
              className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md w-full"
            />
          </div>
          <div className="col-span-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Business Name
            </label>
            <input
              type="text"
              value={vendor?.company_name}
              onChange={(e) => setVendor({ ...vendor, company_name: e.target.value })}
              disabled={!isEditing}
              className="mt-1 border-gray-300 dark:border-gray-600 rounded-md w-full"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            GPS Location
          </label>
          <div className="mt-1 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 dark:text-gray-400">
                Latitude
              </label>
              <input
                type="number"
                step="0.000001"
                value={vendor?.location?.lat}
                onChange={(e) => setVendor({
                  ...vendor,
                  location: { ...vendor?.location, lat: parseFloat(e.target.value) }
                })}
                disabled={!isEditing}
                className="border-gray-300 dark:border-gray-600 rounded-md w-full"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 dark:text-gray-400">
                Longitude
              </label>
              <input
                type="number"
                step="0.000001"
                value={vendor?.location?.lng}
                onChange={(e) => setVendor({
                  ...vendor,
                  location: { ...vendor?.location, lng: parseFloat(e.target.value) }
                })}
                disabled={!isEditing}
                className="border-gray-300 dark:border-gray-600 rounded-md w-full"
              />
            </div>
          </div>
          <div className="mt-1 flex items-center text-sm text-gray-600 dark:text-gray-400">
            <LuMapPin className="h-4 w-4 mr-2" />
            <a
              href={`https://www.google.com/maps?q=${vendor?.location?.lat},${vendor?.location?.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#40E0D0]"
            >
              View on Google Maps
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Contact Name
            </label>
            <input
              type="text"
              value={vendor?.contactName}
              onChange={(e) => setVendor({ ...vendor, contactName: e.target.value })}
              disabled={!isEditing}
              className="mt-1 border-gray-300 dark:border-gray-600 rounded-md w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Contact Number
            </label>
            <input
              type="tel"
              value={vendor?.phone}
              onChange={(e) => setVendor({ ...vendor, phone: e.target.value })}
              disabled={!isEditing}
              className="mt-1 border-gray-300 dark:border-gray-600 rounded-md w-full"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Address
          </label>
          <div className="mt-1">
            <textarea
              value={vendor?.address}
              onChange={(e) => setVendor({ ...vendor, address: e.target.value })}
              disabled={!isEditing}
              rows={3}
              className="border-gray-300 dark:border-gray-600 rounded-md w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}