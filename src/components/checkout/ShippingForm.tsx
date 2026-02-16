import { useState } from 'react';
import { LuMapPin,LuPhone,LuMail,LuBuilding } from "react-icons/lu";
import PhoneInput from '../common/PhoneInput';
import { ShippingAddress } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { countries } from '../../services/api/country';
import { useCart } from '../../hooks/useCart';

interface Props {
  onSubmit: (address: ShippingAddress) => void;
  initialAddress?: Partial<ShippingAddress>;
  isLoading?: boolean;
  address: any;
  setAddress: any;
}

export default function ShippingForm({ onSubmit, isLoading = false, address, setAddress }: Props) {
  const { allItemsHaveVendorLTA } = useCart();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(address);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (value: string) => {
    setAddress(prev => ({ ...prev, phone: value }));
  };
  const { user } = useAuth();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Contact Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Contact Information</h3>

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Full Name *
          </label>
          <div className="mt-1 relative">
            <input
              type="text"
              id="name"
              name="name"
              defaultValue={user?.name}
              required
              onChange={handleChange}
              className="pl-10 metallic-input block w-full"
              placeholder="John Doe"
            />
            <LuBuilding className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Phone Number *
          </label>
          <div className="mt-1">
            <PhoneInput
              defaultValue={address?.phone}
              onChange={handlePhoneChange}
              value={address?.phone}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Email *
          </label>
          <div className="mt-1 relative">
            <input
              type="email"
              id="email"
              name="email"
              required
              defaultValue={address?.email}
              onChange={handleChange}
              className="pl-10 metallic-input block w-full"
              placeholder="john@example.com"
            />
            <LuMail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Delivery Address */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Delivery Address</h3>
        {/* <div className="flex items-center gap-2">
          <input type="checkbox" name="isInternational" id="isInternational" checked={address.isInternational}
            onChange={() => setAddress(prev => ({ ...prev, isInternational: !prev.isInternational }))} />
          <label htmlFor="isInternational">Is International Delivery</label>
          </div> */}
        {/* <div>
          {
            address.isInternational && (
              <div className="space-y-4 pb-4 w-full ">
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Country *
                </label>

                <select onChange={
                  (e)=>{
                    const value = e.target.value;
                    const country = countries.find((c: any) => c.code === value);
                    setAddress(prev => ({ ...prev, country: country?.name, countryCode: country.code }));
                  }
                } name="country" id="country" required className="w-full metallic-input">
                  {
                    countries.map((c: any, i: any) => (
                      <option className="metallic-input" key={i} value={c.code}>{c.name}</option>
                    ))
                  }
                </select>
              </div>
            )
          }

          <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            City *
          </label>
          {
            address.isInternational ? (
              <input type="text" name="city" id="city" required className="mt-1 metallic-input block w-full" />
            ) : (
              <select
            id="city"
            name="city"
            required
            defaultValue={address?.city}
            onChange={handleChange}
            className="mt-1 metallic-input block w-full"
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
            )
          }
        </div> */}

        <div>
          <label htmlFor="area" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Area *
          </label>
          <div className="mt-1 relative">
            <input
              type="text"
              id="area"
              name="area"
              required
              defaultValue={address?.area}
              onChange={handleChange}
              className="pl-10 metallic-input block w-full"
              placeholder="Al Barsha"
            />
            <LuMapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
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
            defaultValue={address?.street}
            onChange={handleChange}
            className="mt-1 metallic-input block w-full"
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
            defaultValue={address?.building}
            onChange={handleChange}
            className="mt-1 metallic-input block w-full"
          />
        </div>

        <div>
          <label htmlFor="addressLine1" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Apartment/Office Number *
          </label>
          <input
            type="text"
            id="addressLine1"
            name="addressLine1"
            required
            defaultValue={address?.addressLine1}
            onChange={handleChange}
            className="mt-1 metallic-input block w-full"
          />
        </div>

        <div>
          <label htmlFor="addressLine2" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Additional Address Details
          </label>
          <input
            type="text"
            id="addressLine2"
            name="addressLine2"
            defaultValue={address?.addressLine2}
            onChange={handleChange}
            className="mt-1 metallic-input block w-full"
          />
        </div>

        <div>
          <label htmlFor="landMark" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Landmark
          </label>
          <input
            type="text"
            id="landMark"
            name="landMark"
            defaultValue={address?.landmark}
            onChange={handleChange}
            className="mt-1 metallic-input block w-full"
            placeholder="Near Dubai Mall"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#40E0D0] hover:bg-[#20B2AA] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#40E0D0] disabled:opacity-50"
      >
        {isLoading ? 'Calculating Shipping...' : 'Calculate Shipping'}
      </button>
    </form>
  );
}