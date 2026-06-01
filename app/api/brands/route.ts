import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Brand from '@/models/Brand';
import { sampleBrands } from '@/data/sampleProducts';

export async function GET() {
  try {
    await connectDB();
    const brands = await Brand.find({ isActive: true });
    
    if (!brands || brands.length === 0) {
      return NextResponse.json({ success: true, data: sampleBrands, isFallback: true });
    }
    
    return NextResponse.json({ success: true, data: brands });
  } catch (error: any) {
    return NextResponse.json({ success: true, data: sampleBrands, isFallback: true, dbError: error.message });
  }
}
