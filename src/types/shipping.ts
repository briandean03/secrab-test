export interface ShippingStatus {
  code: string;
  label: string;
  timestamp: string;
  description?: string;
  location?: string;
}

export interface ShippingTimeline {
  orderId: string;
  trackingNumber: string;
  currentStatus: string;
  estimatedDelivery?: string;
  timeline: ShippingStatus[];
  state: string;
  paymentMode?: string;
}