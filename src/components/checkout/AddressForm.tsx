import { useState } from 'react';

interface Address {
  city: string;
  area: string;
  street: string;
  building: string;
  apartment?: string;
}

interface Props {
  onSubmit: (address: Address) => void;
  initialAddress?: Partial<Address>;
}

export default function AddressForm({ onSubmit, initialAddress = {} }: Props) {
  const [address, setAddress] = useState<Address>({
    city: initialAddress.city || '',
    area: initialAddress.area || '',
    street: initialAddress.street || '',
    building: initialAddress.building || '',
    apartment: initialAddress.apartment || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(address);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          City *
        </label>
        <select
          id="city"
          name="city"
          required
          value={address.city}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-[#40E0D0] focus:ring-[#40E0D0]"
        >
          <option value="">Select City</option>
          <option value="Dubai">Dubai</option>
          <option value="Abu Dhabi">Abu Dhabi</option>
          <option value="Sharjah">Sharjah</option>
          <option value="Ajman">Ajman</option>
          <option value="Ras Al Khaimah">Ras Al Khaimah</option>
          <option value="Fujairah">Fujairah</option>
          <option value="Umm Al Quwain">Umm Al Quwain</option>
        </select>
      </div>

      <div>
        <label htmlFor="area" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Area *
        </label>
        <input
          type="text"
          id="area"
          name="area"
          required
          value={address.area}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-[#40E0D0] focus:ring-[#40E0D0]"
          placeholder="e.g., Al Barsha"
        />
      </div>

      <div>
        <label htmlFor="street" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Street *
        </label>
        <input
          type="text"
          id="street"
          name="street"
          required
          value={address.street}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-[#40E0D0] focus:ring-[#40E0D0]"
        />
      </div>

      <div>
        <label htmlFor="building" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Building Name/Number *
        </label>
        <input
          type="text"
          id="building"
          name="building"
          required
          value={address.building}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-[#40E0D0] focus:ring-[#40E0D0]"
        />
      </div>

      <div>
        <label htmlFor="apartment" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Apartment/Office Number
        </label>
        <input
          type="text"
          id="apartment"
          name="apartment"
          value={address.apartment}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-[#40E0D0] focus:ring-[#40E0D0]"
        />
      </div>

      <button
        type="submit"
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#40E0D0] hover:bg-[#20B2AA] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#40E0D0]"
      >
        Calculate Shipping
      </button>
    </form>
  );
}