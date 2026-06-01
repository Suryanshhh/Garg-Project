import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Category from '@/models/Category';
import { sampleCategories } from '@/data/sampleProducts';

export async function GET() {
  try {
    await connectDB();
    const categories = await Category.find({ isActive: true });
    
    if (!categories || categories.length === 0) {
      return NextResponse.json({ success: true, data: sampleCategories, isFallback: true });
    }
    
    return NextResponse.json({ success: true, data: categories });
  } catch (error: any) {
    return NextResponse.json({ success: true, data: sampleCategories, isFallback: true, dbError: error.message });
  }
}
