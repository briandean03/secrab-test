import { Order } from '../../types/order';

const API_BASE = `${import.meta.env.VITE_API_BASE_URL}/wp-json/wc/v3`;

export async function fetchUserOrders({ customerId }: { customerId: string }): Promise<Order[]> {
  try {
    const response = await fetch(`${API_BASE}/orders?customer=${customerId}`, {
      headers: {
        'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Transform WooCommerce order data to our Order type
    return data.map((order: any) => ({
      id: order.id,
      orderNumber: order.number,
      date: order.date_created,
      status: order.status,
      trackingNumber: order.tracking_number,
      total: parseFloat(order.total),
      items: order.line_items.map((item: any) => ({
        id: item.id,
        name: item.name,
        sku: item.sku,
        quantity: item.quantity,
        price: parseFloat(item.price),
        total: parseFloat(item.total)
      }))
    }));
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
}
export async function fetchSingleOrder({ orderId }: { orderId: string }): Promise<Order> {
  try {
    const response = await fetch(`${API_BASE}/orders/${orderId}`, {
      headers: {
        'Authorization': `Basic ${import.meta.env.VITE_WOOCOMMERCE_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Transform WooCommerce order data to our Order type
    return {
      id: data.id,
      orderNumber: data.number,
      date: data.date_created,
      status: data.status,
      trackingNumber: data.meta_data?.find((meta: any) => meta.key === '_swftbox_tracking')?.value || 'No tracking',
      total: parseFloat(data.total),

      items: data.line_items.map((item: any) => ({
        id: item.id,
        product_id: item.product_id,
        name: item.name,
        sku: item.sku,
        quantity: item.quantity,
        price: parseFloat(item.price),
        total: parseFloat(item.total)
      }))
    };
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
}