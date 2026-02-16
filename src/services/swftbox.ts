import { ShippingAddress, Part } from '../types';
import { DeliveryOrder } from '../types/delivery';

interface SwftBoxConfig {
  baseUrl: string;
  clientId: string;
  clientSecret: string;
}

interface ShippingRate {
  id: string;
  service: string;
  price: number;
  estimatedDays: string;
  provider: string;
}

class SwftBoxService {
  private config: SwftBoxConfig;
  private token: string | null = null;
  private tokenExpiry: number = 0;

  constructor() {
    this.config = {
      baseUrl: 'https://api.swftbox.com/v1',
      clientId: '7326803f-c88b-45db-800d-a691f7cc049b',
      clientSecret: '1a4b51b6e8ac4ff4c6f6f2dbff932042ff18f24a746f991dd3e269b34682f0e4'
    };
  }

  private async authenticate(): Promise<string> {
    if (this.token && Date.now() < this.tokenExpiry) {
      return this.token;
    }

    try {
      const response = await fetch(`${this.config.baseUrl}/auth/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          client_id: this.config.clientId,
          client_secret: this.config.clientSecret,
        }),
      });

      if (!response.ok) {
        throw new Error('Authentication failed');
      }

      const data = await response.json();
      this.token = data.access_token;
      this.tokenExpiry = Date.now() + (data.expires_in * 1000);
      return this.token;
    } catch (error) {
      console.error('SwftBox authentication error:', error);
      throw error;
    }
  }

  async calculateRates(
    address: ShippingAddress,
    items: Part[]
  ): Promise<ShippingRate[]> {
    try {
      const token = await this.authenticate();

      const payload = {
        customerInfo: {
          name: address.name,
          phone: address.phone,
          email: address.email,
          country: address.country,
          city: address.city,
          countryCode: address.countryCode,
          addressLine1: address.addressLine1,
          addressLine2: address.addressLine2,
          area: address.area,
          street: address.street,
          building: address.building,
          landMark: address.landMark,
          coordinates: address.coordinates,
        },
        items: items.map(item => ({
          quantity: 1,
          name: item.name,
          price: item.price,
          weight: item.weight || 1,
          weightUnit: 'kg',
          sku: item.sku,
          description: item.description,
        })),
      };

      const response = await fetch(`${this.config.baseUrl}/shipping/calculate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to calculate shipping rates');
      }

      const data = await response.json();
      return this.transformRates(data.rates);
    } catch (error) {
      console.error('SwftBox rate calculation error:', error);
      throw error;
    }
  }

  async createOrder(
    address: ShippingAddress,
    items: Part[],
    selectedRate: string
  ): Promise<{ orderId: string; trackingNumber: string }> {
    try {
      const token = await this.authenticate();

      const payload = {
        reference: `ORDER-${Date.now()}`,
        brandName: 'SECRAB Auto Parts',
        customerInfo: {
          name: address.name,
          phone: address.phone,
          email: address.email,
          country: address.country,
          city: address.city,
          countryCode: address.countryCode,
          addressLine1: address.addressLine1,
          addressLine2: address.addressLine2,
          area: address.area,
          street: address.street,
          building: address.building,
          landMark: address.landMark,
          coordinates: address.coordinates,
        },
        items: items.map(item => ({
          quantity: 1,
          name: item.name,
          price: item.price,
          weight: item.weight || 1,
          weightUnit: 'kg',
          sku: item.sku,
          description: item.description,
        })),
        paymentAmount: items.reduce((total, item) => total + item.price, 0),
        requireDeliveryNote: true,
        requireProofOfId: true,
        requireCustomerProofSignature: true,
        deliveryInstructions: '',
        packageCount: items.length,
      };

      const response = await fetch(`${this.config.baseUrl}/orders`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      const data = await response.json();
      return {
        orderId: data.orderId,
        trackingNumber: data.trackingNumber,
      };
    } catch (error) {
      console.error('SwftBox order creation error:', error);
      throw error;
    }
  }

  async getOrderStatus(orderId: string): Promise<DeliveryOrder> {
    try {
      const token = await this.authenticate();
      
      const response = await fetch(`${this.config.baseUrl}/orders/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch order status');
      }

      return await response.json();
    } catch (error) {
      console.error('SwftBox order status error:', error);
      throw error;
    }
  }

  private transformRates(apiRates: any[]): ShippingRate[] {
    return apiRates.map(rate => ({
      id: rate.id,
      service: rate.serviceName,
      price: rate.totalAmount,
      estimatedDays: rate.estimatedDeliveryTime,
      provider: 'SwftBox',
    }));
  }
}

export const swftboxService = new SwftBoxService();