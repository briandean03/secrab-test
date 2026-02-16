import { StripeElementStyle } from '@stripe/stripe-js';

export type Category =
  | 'Engine Parts'
  | 'Transmission'
  | 'Brakes'
  | 'Suspension'
  | 'Electrical'
  | 'Body Parts'
  | 'Interior'
  | 'Wheels & Tires'
  | 'Exhaust'
  | 'Cooling System';

export type Condition = 'New' | 'Used' | 'Refurbished';

export interface Part {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  manufacturerNumber: string;
  sku: string;
  brand: string;
  model: string;
  startYear: number;
  endYear: number;
  engineType: string;
  category: Category;
  condition: Condition;
  images: string[];
  vendorId: string;
  stock: number;
  createdAt: string;
  updatedAt: string;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  tags?: { slug: string; name: string }[];
}

export interface Vendor {
  id: string;
  name: string;
  description: string;
  rating: number;
  totalSales: number;
  joinedDate: string;
  logo?: string;
}

export interface SearchFilters {
  searchTerm?: string;
  category?: Category;
  condition?: Condition;
  yearRange?: {
    start: number;
    end: number;
  };
  brand?: string;
  model?: string;
  engineType?: string;
  vinNumber?: string;
  priceRange?: {
    min: number;
    max: number;
  };
}

export interface DeliverySlot {
  from: string;
  to: string;
  date: string;
}

export interface ShippingAddress {
  name: string;
  phone: string;
  email: string;
  country: string;
  isInternational: boolean;
  city: string;
  countryCode: string;
  addressLine1: string;
  addressLine2?: string;
  area: string;
  street: string;
  building: string;
  landMark?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface ShippingRate {
  id: string;
  service: string;
  price: number;
  estimatedDays: string;
  provider: string;
}

export interface StripeConfig {
  publishableKey: string;
  appearance: {
    theme: string;
    variables: {
      colorPrimary: string;
      colorBackground: string;
      colorText: string;
      colorDanger: string;
      fontFamily: string;
      spacingUnit: string;
      borderRadius: string;
    };
  };
}


export interface CategoryType {
  value: number;
  label: string;
}