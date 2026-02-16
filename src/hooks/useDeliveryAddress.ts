import { create } from 'zustand';

interface DeliveryAddress {
  street: string;
  building: string;
  addressLine1: string; // Apartment/Office number
  landMark: string;
}

interface DeliveryAddressStore {
  address: DeliveryAddress;
  setAddress: (address: Partial<DeliveryAddress>) => void;
}

export const useDeliveryAddress = create<DeliveryAddressStore>((set) => ({
  address: {
    street: '',
    building: '',
    addressLine1: '',
    landMark: '',
  },
  setAddress: (newAddress) => set((state) => ({
    address: { ...state.address, ...newAddress }
  })),
}));