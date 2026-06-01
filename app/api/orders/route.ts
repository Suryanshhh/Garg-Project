import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import Cart from '@/models/Cart';
import Product from '@/models/Product';
import { verifyToken } from '@/lib/jwt';

// Helper to get authenticated user
async function getAuthenticatedUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) return null;
  
  const decoded = verifyToken(token) as any;
  return decoded;
}

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const orders = await Order.find({ userId: user.id }).sort({ createdAt: -1 });
    
    return NextResponse.json({
      success: true,
      orders
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const {
      customerDetails,
      items,
      subtotal,
      couponCode,
      couponDiscount,
      deliveryCharge,
      handlingFee,
      finalAmount,
      paymentMethod,
      deliveryAddress,
      distanceFromShop,
      paymentStatus = 'pending',
      manualUpiTransactionId
    } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Order must contain items' }, { status: 400 });
    }

    if (!deliveryAddress) {
      return NextResponse.json({ error: 'Delivery address is required' }, { status: 400 });
    }

    await connectDB();

    // 1. Double check and decrement stock for items
    for (const item of items) {
      // It can be a real product from DB or fallback product (mock fallback products will have string IDs)
      // If it is a real Mongo product, try to decrement stock
      const product = await Product.findById(item.productId);
      if (product) {
        if (item.variantId) {
          const variant = product.variants.id(item.variantId);
          if (variant) {
            if (variant.stock < item.quantity) {
              return NextResponse.json({ 
                error: `Insufficient stock for variant ${variant.variantName} of product ${product.name}` 
              }, { status: 400 });
            }
            variant.stock -= item.quantity;
            if (variant.stock <= 0) variant.isAvailable = false;
          }
        } else {
          if (product.stock < item.quantity) {
            return NextResponse.json({ 
              error: `Insufficient stock for product ${product.name}` 
            }, { status: 400 });
          }
          product.stock -= item.quantity;
          if (product.stock <= 0) product.isAvailable = false;
        }
        await product.save();
      }
    }

    // 2. Generate a unique order number
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randNum = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `GARG-${dateStr}-${randNum}`;

    // 3. Create the order document
    const order = await Order.create({
      orderNumber,
      userId: user.id,
      customerDetails: {
        name: customerDetails?.name || user.name || 'Customer',
        email: customerDetails?.email || user.email || '',
        phone: customerDetails?.phone || '9999999999'
      },
      items: items.map((item: any) => ({
        productId: item.productId,
        variantId: item.variantId || null,
        quantity: item.quantity,
        priceAtTime: item.priceAtTime
      })),
      subtotal,
      couponCode,
      couponDiscount,
      deliveryCharge,
      handlingFee,
      finalAmount,
      paymentMethod,
      paymentStatus,
      manualUpiTransactionId,
      orderStatus: 'placed',
      deliveryAddress,
      distanceFromShop
    });

    // 4. Clear user's active cart in MongoDB since order is placed
    await Cart.findOneAndDelete({ userId: user.id });

    return NextResponse.json({
      success: true,
      order
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
