import { DeliverySlot } from './index';

export type DeliveryStatus = 
  | 'PENDING'
  | 'CONFIRMED'
  | 'AT_DEPOT'
  | 'DELIVERING'
  | 'ATTEMPTED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'PAYMENT_CHANGE'
  | 'ORDER_UPDATE';

export interface DeliveryTimelineEvent {
  event: DeliveryStatus;
  date: string;
  comment?: string;
  orderUpdates?: string[];
  failedAttempt?: number;
}

export interface DeliveryTiming {
  expectedDropDateEnd: string;
  expectedDropDateStart: string;
  expectedPickupDateEnd: string;
  expectedPickupDateStart: string;
}

export interface DeliveryOrder {
  reference: string;
  swftboxTracking: string;
  status: DeliveryStatus;
  deliveryType: string;
  trackingUrl: string;
  shippingLabelUrl: string;
  brandName: string;
  paymentMode: string;
  isReverse: boolean;
  requireProofOfId: boolean;
  requireDeliveryNote: boolean;
  allowCustomerProofSignature: boolean;
  packageCount: number;
  failedAttemptCount: number;
  timing: DeliveryTiming;
  timeline: DeliveryTimelineEvent[];
}