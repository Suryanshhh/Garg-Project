'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Star, Package, Tag, AlertTriangle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import QuantitySelector from '@/components/QuantitySelector';
import LoadingSpinner from '@/components/LoadingSpinner';
import ProductCard from '@/components/ProductCard';
import { Plus } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const { cartItems, addToCart, updateQuantity } = useCart();

  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!slug) return;
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products/${slug}`);
        const data = await res.json();
        if (data.success) {
          setProduct(data.data);
          // Fetch related products
          const allRes = await fetch('/api/products');
          const allData = await allRes.json();
          if (allData.success) {
            const categoryId = data.data.category?._id || data.data.category;
            const related = allData.data
              .filter((p: any) => p._id !== data.data._id && (p.category?._id === categoryId || p.category === categoryId))
              .slice(0, 4);
            setRelatedProducts(related.length > 0 ? related : allData.data.filter((p: any) => p._id !== data.data._id).slice(0, 4));
          }
        } else {
          setError('Product not found');
        }
      } catch (e) {
        setError('Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <LoadingSpinner size="lg" />
    </div>
  );

  if (error || !product) return (
    <div className="container mx-auto px-4 py-20 text-center">
      <p className="text-lg font-bold text-gray-700 mb-4">{error || 'Product not found'}</p>
      <Link href="/products" className="text-green-600 font-semibold hover:underline">← Back to Products</Link>
    </div>
  );

  const hasVariants = product.variants && product.variants.length > 0;
  const currentVariant = hasVariants ? product.variants[selectedVariantIndex] : null;

  const price = currentVariant?.price ?? product.price;
  const discountPrice = currentVariant?.discountPrice ?? product.discountPrice;
  const hasDiscount = discountPrice !== undefined && discountPrice < price;
  const activePrice = hasDiscount ? discountPrice : price;
  const discountPct = hasDiscount ? Math.round(((price - discountPrice) / price) * 100) : 0;
  const stock = currentVariant?.stock ?? product.stock;
  const isOutOfStock = stock <= 0;

  const cartItem = cartItems.find(
    (item) => item.productId === product._id && item.variantId === currentVariant?._id
  );

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6">
        <Link href="/" className="hover:text-green-600">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-green-600">Products</Link>
        <span>/</span>
        <span className="text-gray-700 font-semibold line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Gallery */}
        <div className="space-y-3">
          <div className="relative bg-white border rounded-2xl overflow-hidden aspect-square shadow-sm">
            <img
              src={product.images?.[selectedImageIndex] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80'}
              alt={product.name}
              className="w-full h-full object-contain p-6"
            />
            {hasDiscount && (
              <div className="absolute top-4 left-4 bg-green-600 text-white text-xs font-black px-2.5 py-1 rounded-lg shadow">
                {discountPct}% OFF
              </div>
            )}
            {isOutOfStock && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                <span className="bg-red-100 text-red-700 font-extrabold px-4 py-2 rounded-xl border border-red-200 text-sm">
                  OUT OF STOCK
                </span>
              </div>
            )}
          </div>

          {/* Thumbnail strip */}
          {product.images?.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setSelectedImageIndex(i)}
                  className={`w-16 h-16 rounded-xl border-2 overflow-hidden transition ${
                    selectedImageIndex === i ? 'border-green-500' : 'border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-4">
          {/* Brand */}
          {product.brand?.name && (
            <span className="text-xs font-extrabold text-green-600 uppercase tracking-widest">
              {product.brand.name}
            </span>
          )}

          {/* Name */}
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight">{product.name}</h1>

          {/* Price Block */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-black text-gray-900">₹{activePrice}</span>
            {hasDiscount && (
              <>
                <span className="text-lg text-gray-400 line-through font-medium">₹{price}</span>
                <span className="text-sm font-extrabold text-green-600 bg-green-50 px-2 py-0.5 rounded-lg border border-green-100">
                  Save ₹{price - discountPrice}
                </span>
              </>
            )}
          </div>

          {/* Stock Info */}
          <div className="flex items-center gap-2">
            {isOutOfStock ? (
              <span className="flex items-center gap-1.5 text-sm text-red-600 font-semibold">
                <AlertTriangle size={15} /> Out of Stock
              </span>
            ) : stock < 5 ? (
              <span className="flex items-center gap-1.5 text-sm text-orange-600 font-semibold">
                <Package size={15} /> Only {stock} left!
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-sm text-green-600 font-semibold">
                <Package size={15} /> In Stock
              </span>
            )}
          </div>

          {/* Variant Selector */}
          {hasVariants && product.variants.length > 1 && (
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Select Size / Variant</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v: any, i: number) => (
                  <button
                    key={v._id || i}
                    onClick={() => setSelectedVariantIndex(i)}
                    disabled={!v.isAvailable || v.stock <= 0}
                    className={`px-4 py-2 rounded-xl border-2 text-sm font-bold transition ${
                      selectedVariantIndex === i
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    } disabled:opacity-40 disabled:cursor-not-allowed`}
                  >
                    {v.variantName} · {v.unit}
                    {v.discountPrice ? <span className="ml-1 text-green-600">₹{v.discountPrice}</span> : <span className="ml-1">₹{v.price}</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart */}
          {!isOutOfStock && (
            <div className="flex items-center gap-4 mt-2">
              {cartItem ? (
                <div className="flex items-center gap-3">
                  <QuantitySelector
                    quantity={cartItem.quantity}
                    stock={stock}
                    onIncrease={() => updateQuantity(product._id, currentVariant?._id, cartItem.quantity + 1)}
                    onDecrease={() => updateQuantity(product._id, currentVariant?._id, cartItem.quantity - 1)}
                    size="lg"
                  />
                  <span className="text-sm text-gray-500 font-medium">in cart</span>
                </div>
              ) : (
                <button
                  onClick={() => addToCart(product, currentVariant || undefined)}
                  className="flex items-center gap-2 px-8 py-3.5 bg-green-600 text-white font-extrabold rounded-xl hover:bg-green-700 transition shadow-md hover:shadow-lg active:scale-95 text-sm"
                >
                  <Plus size={18} /> Add to Cart
                </button>
              )}
            </div>
          )}

          {/* Category */}
          {product.category?.name && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Tag size={14} />
              <span>Category: </span>
              <Link href={`/products?category=${product.category._id}`} className="text-green-600 font-semibold hover:underline">
                {product.category.name}
              </Link>
            </div>
          )}

          {/* Description */}
          <div className="bg-gray-50 rounded-xl p-4 border">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">About this product</p>
            <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Tags */}
          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag: string) => (
                <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-500 text-xs font-semibold rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-black text-gray-800 mb-5">You Might Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {relatedProducts.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
