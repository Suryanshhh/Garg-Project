import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/models/Product';
import { sampleProducts } from '@/data/sampleProducts';

export async function GET(req: Request) {
  try {
    await connectDB();
    const products = await Product.find({ isAvailable: true }).populate('category brand');
    
    if (!products || products.length === 0) {
      return NextResponse.json({ success: true, data: sampleProducts, isFallback: true });
    }
    
    return NextResponse.json({ success: true, data: products });
  } catch (error: any) {
    // If database connection fails, return mock data to prevent app crash
    return NextResponse.json({ success: true, data: sampleProducts, isFallback: true, dbError: error.message });
  }
}

