export interface OrderItem {
  id: number;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  total: number;
  product_id: number;
}

export interface Order {
  id: number;
  orderNumber: string;
  date: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled' | 'refunded' | 'failed';
  trackingNumber?: string;
  total: number;
  items: OrderItem[];
}