import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Coupon from '@/models/Coupon';

const FALLBACK_COUPONS = [
  {
    code: 'WELCOME10',
    discountType: 'percentage' as const,
    discountValue: 10,
    minimumOrderValue: 100,
    maximumDiscount: 50,
    isActive: true,
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
  },
  {
    code: 'FREE50',
    discountType: 'flat' as const,
    discountValue: 50,
    minimumOrderValue: 300,
    isActive: true,
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  },
  {
    code: 'GROCERY20',
    discountType: 'percentage' as const,
    discountValue: 20,
    minimumOrderValue: 200,
    maximumDiscount: 100,
    isActive: true,
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  }
];

export async function POST(req: Request) {
  try {
    const { code, orderValue } = await req.json();
    if (!code) {
      return NextResponse.json({ error: 'Coupon code is required' }, { status: 400 });
    }

    const uppercaseCode = code.toUpperCase();
    await connectDB();

    let coupon = await Coupon.findOne({ code: uppercaseCode, isActive: true });

    // Fallback if not in DB
    if (!coupon) {
      const fallback = FALLBACK_COUPONS.find((c) => c.code === uppercaseCode);
      if (fallback) {
        coupon = fallback;
      }
    }

    if (!coupon) {
      return NextResponse.json({ error: 'Invalid coupon code' }, { status: 400 });
    }

    // Validate Expiry
    if (new Date(coupon.expiryDate) < new Date()) {
      return NextResponse.json({ error: 'Coupon has expired' }, { status: 400 });
    }

    // Validate Usage Limit
    if (coupon.usageLimit !== undefined && coupon.usedCount >= coupon.usageLimit) {
      return NextResponse.json({ error: 'Coupon usage limit reached' }, { status: 400 });
    }

    // Validate Minimum Order Value
    if (orderValue < coupon.minimumOrderValue) {
      return NextResponse.json(
        { error: `Minimum order value of ₹${coupon.minimumOrderValue} required for this coupon` },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      coupon: {
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        minimumOrderValue: coupon.minimumOrderValue,
        maximumDiscount: coupon.maximumDiscount
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
