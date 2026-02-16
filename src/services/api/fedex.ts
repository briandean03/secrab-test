import { ShippingAddress, Part } from '../../types';
import { DeliveryOrder } from '../../types/delivery';
import { getDefaultShippingRates } from '../../utils/shipping';

class FedexAPI {
  private config: {
    baseUrl: string;
    apiKey: string;
  };

  constructor() {
    this.config = {
      baseUrl: 'https://api.fedex.com',
      apiKey: import.meta.env.VITE_FEDEX_API_KEY || ''
    };
  }

  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    try {
      const response = await fetch(`${this.config.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`Fedex API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.warn('Fedex API request failed:', error);
      throw error;
    }
  }

  async calculateRates(address: ShippingAddress, items: Part[], pickupCity: string, pickupCountry: string) {
    try {
      let cityPrice = 0;
      let weightCharge = 0;
      const currentHour = new Date().getHours();
      const isSameDayActive = currentHour >= 0 && currentHour <= 9;

      const totalWeight = items.reduce((sum, item) => {
        const weight = item.weight ? parseFloat(item.weight.toString()) : 1;
        return sum + weight;
      }, 0);

      if (address.city === 'Dubai' || address.city === 'Sharjah') {
        cityPrice = isSameDayActive ? 40 : 18.75;
      } else {
        cityPrice = 21.75;
      }

      if (totalWeight > 50) {
        weightCharge = 250;
      } else if (totalWeight > 14) {
        weightCharge = (totalWeight - 14) * 2;
      } else {
        weightCharge = 0;
      }

      const totalPrice = Math.round((cityPrice + weightCharge) * 100) / 100;
      console.log("totalPrice", totalPrice, totalWeight, '+', weightCharge);

      const rates = [];

      const allItemsHaveLTA = items.every(item => {
        const vendorAttribute = item.attributes?.find(attr => attr.name === "Vendor_ID");
        return vendorAttribute && vendorAttribute.options?.some(option => option.startsWith("LTA"));
      });

      if (allItemsHaveLTA) {
        let baseRate = 0;
        const weight = totalWeight;

        if (weight <= 2) {
          baseRate = 163.70;
        } else if (weight <= 2.9) {
          baseRate = 202.70;
        } else if (weight <= 5.9) {
          baseRate = 78 * weight - 31.30;
        } else if (weight <= 10) {
          baseRate = 28.80 * weight + 214.7;
        } else if (weight <= 70) {
          baseRate = 11.60 * weight + 386.7;
        } else if (weight <= 99) {
          baseRate = 18.60 * weight;
        } else if (weight <= 299) {
          baseRate = 16.10 * weight;
        }

        baseRate += baseRate * 0.133;
        baseRate += baseRate * 0.284;

        const handlingFee = weight <= 5 ? 5 : weight;
        baseRate += handlingFee;
        rates.push({
          id: 'next-day',
          service: 'Next Day Delivery',
          price: totalPrice,
          active: !allItemsHaveLTA,
          estimatedDays: 'Next business day',
          provider: 'Fedex Logistics'
        });
        rates.push({
          id: 'express',
          service: 'Express Delivery',
          price: totalPrice,
          active: false,
          estimatedDays: 'Same Day before 10pm',
          provider: 'Fedex Logistics'
        });
        rates.push({
          id: 'priority',
          service: 'Priority Shipping',
          price: baseRate,
          active: allItemsHaveLTA,
          estimatedDays: '3-4 business days',
          provider: 'FEDEX'
        });
      } else {
        if (address.city !== 'Fujairah' && address.city !== 'Al Ain') {
          rates.push({
            id: 'same-day',
            service: isSameDayActive ? 'Same Day Delivery' : 'Next Day Delivery',
            price: totalPrice,
            active: !allItemsHaveLTA,
            estimatedDays: isSameDayActive ? 'Today (order before 9:00 AM)' : 'Next business day',
            provider: 'Fedex Logistics'
          });
        } else {
          rates.push({
            id: 'next-day',
            service: 'Next Day Delivery',
            price: totalPrice,
            active: !allItemsHaveLTA,
            estimatedDays: 'Next business day',
            provider: 'Fedex Logistics'
          });
        }

        rates.push({
          id: 'express',
          service: 'Express Delivery',
          price: totalPrice,
          active: false,
          estimatedDays: 'Same Day before 10pm',
          provider: 'Fedex Logistics'
        });


      }

      return rates;
    } catch (error) {
      console.info('Error calculating rates:', error);
      throw error;
    }
  }

  async getOrderStatus(orderId: string): Promise<DeliveryOrder> {
    try {
      return await this.makeRequest(`/orders/${orderId}`);
    } catch (error) {
      throw new Error('Failed to fetch order status. Please try again later.');
    }
  }
}

export const fedexAPI = new FedexAPI();