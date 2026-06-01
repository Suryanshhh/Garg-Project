import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/models/Product';
import { sampleProducts } from '@/data/sampleProducts';

type RouteParams = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(req: Request, { params }: RouteParams) {
  try {
    const { slug } = await params;
    await connectDB();
    
    const product = await Product.findOne({ slug, isAvailable: true }).populate('category brand');
    
    if (!product) {
      // Look in fallback data
      const fallbackProduct = sampleProducts.find((p) => p.slug === slug);
      if (fallbackProduct) {
        return NextResponse.json({ success: true, data: fallbackProduct, isFallback: true });
      }
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: product });
  } catch (error: any) {
    // If DB fails, search fallback data
    try {
      const { slug } = await params;
      const fallbackProduct = sampleProducts.find((p) => p.slug === slug);
      if (fallbackProduct) {
        return NextResponse.json({ success: true, data: fallbackProduct, isFallback: true, dbError: error.message });
      }
    } catch (_) {}
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
