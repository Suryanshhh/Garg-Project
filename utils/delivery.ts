import DeliveryRange from '@/models/DeliveryRange';

/**
 * Calculates the distance between two points in km using the Haversine formula
 */
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}

/**
 * Gets the delivery charge based on distance
 * @param distance Distance in km
 * @returns { charge: number, isServiceable: boolean }
 */
export async function getDeliveryCharge(distance: number): Promise<{ charge: number, isServiceable: boolean }> {
  // Find range where distance is between min (inclusive) and max (exclusive or inclusive based on logic)
  const range = await DeliveryRange.findOne({
    minDistanceKm: { $lte: distance },
    maxDistanceKm: { $gte: distance },
    isActive: true
  });

  if (!range || !range.isServiceable) {
    return { charge: 0, isServiceable: false };
  }

  return { charge: range.deliveryCharge, isServiceable: true };
}
