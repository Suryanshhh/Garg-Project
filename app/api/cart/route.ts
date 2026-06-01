import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import connectDB from '@/lib/db';
import Cart from '@/models/Cart';
import { verifyToken } from '@/lib/jwt';

// Helper to get authenticated user from token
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
    const cart = await Cart.findOne({ userId: user.id }).populate('items.productId');
    
    return NextResponse.json({
      success: true,
      cart: cart ? cart.items : []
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

    const { items } = await req.json();
    await connectDB();

    // Map client items to schema items
    const schemaItems = items.map((item: any) => ({
      productId: item.productId,
      variantId: item.variantId || null,
      quantity: item.quantity,
      priceAtTime: item.priceAtTime
    }));

    // Find or update cart
    let cart = await Cart.findOne({ userId: user.id });
    if (cart) {
      cart.items = schemaItems;
      await cart.save();
    } else {
      cart = await Cart.create({
        userId: user.id,
        items: schemaItems
      });
    }

    return NextResponse.json({
      success: true,
      cart: cart.items
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
