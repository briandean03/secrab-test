export type ReturnReason =
  | 'defective'
  | 'wrong_item'
  | 'not_as_described'
  | 'damaged'
  | 'no_longer_needed'
  | 'other';

export interface ReturnRequest {
  orderId: string;
  itemId: string;
  reason: ReturnReason;
  description: string;
  images: File[];
}