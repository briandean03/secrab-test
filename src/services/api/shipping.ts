import { ShippingTimeline } from '../../types/shipping';



export async function fetchShippingStatus(trackingNumber: string): Promise<ShippingTimeline> {

  try {
    const response = await fetch(`${import.meta.env.VITE_SWFTBOX_API}/orders/${trackingNumber}`, {
      headers: {
        'x-api-key': import.meta.env.VITE_SWFTBOX_API_KEY,
        'Content-Type': 'application/json',
      },
    });


    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error response body:', errorText);
      throw new Error('Failed to fetch shipping status');
    }

    const data = await response.json();


    const shippingData = data.data;
    const shippingModifyData = shippingData?.timelines


    return {
      "orderId": shippingData.id,
      'state': shippingData.state,
      "trackingNumber": shippingData.swftboxTracking,
      "currentStatus": shippingData.status,
      "estimatedDelivery": shippingData.timing.expectedDropDateEnd,
      "timeline": shippingModifyData,
      "paymentMode": shippingData.paymentMode
    };
  } catch (error) {
    console.error('Error fetching shipping status:', error);
    throw error;
  }
}

export async function transformShippingData(apiResponse: any): Promise<any> {
  return {
    orderId: apiResponse.id,
    trackingNumber: apiResponse.swftboxTracking,
    currentStatus: apiResponse.status,
    estimatedDelivery: apiResponse.timing.expectedDropDateEnd,
    timeline: [
      {
        code: "REQUESTED",
        label: "Requested",
        timestamp: apiResponse.createdAt,
        description: "Order has been requested.",
        location: `${apiResponse.from.city}, ${apiResponse.from.country}`
      },
      {
        code: "TRANSIT",
        label: "In Transit",
        timestamp: apiResponse.timing.expectedPickupDateStart,
        description: "Package is on its way to the destination.",
        location: `${apiResponse.to.city || "Unknown"}, ${apiResponse.to.country || "Unknown"}`
      },
      {
        code: "OUT_FOR_DELIVERY",
        label: "Out for Delivery",
        timestamp: apiResponse.timing.expectedDropDateStart,
        description: "Package is out for delivery.",
        location: `${apiResponse.to.city || "Unknown"}, ${apiResponse.to.country || "Unknown"}`
      },
      {
        code: "DELIVERED",
        label: "Delivered",
        timestamp: apiResponse.timing.expectedDropDateEnd,
        description: "Package has been delivered to the recipient.",
        location: `${apiResponse.to.city || "Unknown"}, ${apiResponse.to.country || "Unknown"}`
      }
    ]
  };
}