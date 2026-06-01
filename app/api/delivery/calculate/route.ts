import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import ShopSettings from '@/models/ShopSettings';
import { calculateDistance, getDeliveryCharge } from '@/utils/delivery';

export async function POST(req: Request) {
  try {
    const { address } = await req.json();
    if (!address) {
      return NextResponse.json({ error: 'Address is required' }, { status: 400 });
    }

    await connectDB();

    // 1. Get Shop Settings for coordinates
    let shopLat = 28.7041; // Default seeded lat
    let shopLng = 77.1025; // Default seeded lng
    let handlingFee = 5;
    let maxDistance = 8;

    const settings = await ShopSettings.findOne();
    if (settings) {
      shopLat = settings.shopLatitude;
      shopLng = settings.shopLongitude;
      handlingFee = settings.handlingFee;
      maxDistance = settings.maxDeliveryDistance;
    }

    // 2. Get customer coordinates (fallback to demo coordinates if missing)
    // We add a demo coordinate option if none are supplied so checkout is fully functional
    const customerLat = address.latitude ?? 28.7141; // ~1.4 km from shop
    const customerLng = address.longitude ?? 77.1125;

    // 3. Calculate distance
    const distance = calculateDistance(shopLat, shopLng, customerLat, customerLng);

    // 4. Calculate delivery charge using existing model structure
    let deliveryInfo = await getDeliveryCharge(distance);

    // Fallback if delivery range is not seeded/configured in DB
    if (!deliveryInfo.isServiceable && distance <= maxDistance) {
      let charge = 20; // default < 2km
      if (distance > 2 && distance <= 5) charge = 35;
      else if (distance > 5 && distance <= 8) charge = 50;

      deliveryInfo = {
        charge,
        isServiceable: true
      };
    }

    return NextResponse.json({
      success: true,
      distance: Math.round(distance * 100) / 100, // round to 2 decimal places
      deliveryCharge: deliveryInfo.charge,
      isServiceable: deliveryInfo.isServiceable,
      handlingFee,
      customerCoordinates: {
        latitude: customerLat,
        longitude: customerLng
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
