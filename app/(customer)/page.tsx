'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { CategoryCard, BrandCard } from '@/components/CategoryCard';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [prodRes, catRes, brandRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/categories'),
          fetch('/api/brands'),
        ]);
        const [prodData, catData, brandData] = await Promise.all([
          prodRes.json(),
          catRes.json(),
          brandRes.json(),
        ]);
        if (prodData.success) setProducts(prodData.data);
        if (catData.success) setCategories(catData.data);
        if (brandData.success) setBrands(brandData.data);
      } catch (e) {
        console.error('Failed to load home data', e);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);
  const allProducts = products.slice(0, 8);
  const offersProducts = products.filter((p) => p.discountPrice && p.discountPrice < p.price).slice(0, 4);

  return (
    <div className="bg-gray-50">

      {/* ── Hero Banner ─────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
        />
        <div className="container mx-auto px-4 py-14 md:py-20 relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold mb-5 border border-white/30">
              <Zap size={13} className="text-yellow-300" />
              Fastest Delivery in Town
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-5 leading-tight tracking-tight">
              Groceries at Your<br />
              <span className="text-yellow-300">Door in Minutes</span>
            </h1>
            <p className="text-green-100 text-base sm:text-lg mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Shop fresh snacks, dairy, cold drinks, instant food, and daily essentials — all from GargShop.
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Link href="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-yellow-400 text-green-900 rounded-xl font-extrabold text-sm hover:bg-yellow-300 transition-all shadow-lg hover:shadow-xl active:scale-95">
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link href="/products?featured=true"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 border border-white/30 text-white rounded-xl font-bold text-sm hover:bg-white/20 backdrop-blur-sm transition-all">
                View Offers
              </Link>
            </div>
          </div>

          {/* Hero Stats */}
          <div className="shrink-0 grid grid-cols-2 gap-3 w-full max-w-xs">
            {[
              { icon: <Truck size={22} />, value: '30 min', label: 'Avg Delivery' },
              { icon: <Shield size={22} />, value: '100%', label: 'Fresh Products' },
              { icon: <Zap size={22} />, value: '₹20', label: 'Min Delivery Fee' },
              { icon: <Shield size={22} />, value: 'COD', label: 'Available' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center">
                <div className="text-yellow-300 flex justify-center mb-1">{stat.icon}</div>
                <div className="text-xl font-black">{stat.value}</div>
                <div className="text-[11px] text-green-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ──────────────────────────────── */}
      <section className="container mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-gray-800">Shop by Category</h2>
          <Link href="/products" className="text-xs text-green-600 font-bold hover:underline flex items-center gap-1">
            All <ArrowRight size={13} />
          </Link>
        </div>

        {loading ? (
          <div className="flex gap-4 overflow-x-auto pb-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-24 h-28 bg-gray-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
            {categories.map((cat) => (
              <div key={cat._id} className="snap-start shrink-0">
                <CategoryCard category={cat} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── Featured Products ────────────────────────── */}
      <section className="container mx-auto px-4 pb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-gray-800">⭐ Featured Products</h2>
          <Link href="/products?featured=true" className="text-xs text-green-600 font-bold hover:underline flex items-center gap-1">
            See all <ArrowRight size={13} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-3 h-64 animate-pulse border" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {(featuredProducts.length > 0 ? featuredProducts : allProducts).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* ── Best Offers Banner ───────────────────────── */}
      {!loading && offersProducts.length > 0 && (
        <section className="container mx-auto px-4 pb-10">
          <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white shadow-lg">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Limited Time</p>
              <h3 className="text-2xl font-black">🔥 Best Deals Today</h3>
              <p className="text-sm opacity-90 mt-1">Use code <span className="font-black bg-white/20 px-2 py-0.5 rounded">WELCOME10</span> for 10% off</p>
            </div>
            <Link href="/products"
              className="shrink-0 px-6 py-3 bg-white text-orange-600 font-extrabold rounded-xl hover:bg-orange-50 transition shadow text-sm">
              Grab Offers →
            </Link>
          </div>
        </section>
      )}

      {/* ── All Products ─────────────────────────────── */}
      <section className="container mx-auto px-4 pb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-gray-800">🛒 All Products</h2>
          <Link href="/products" className="text-xs text-green-600 font-bold hover:underline flex items-center gap-1">
            View all <ArrowRight size={13} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...Array(5)].map((_, i) => <div key={i} className="bg-white rounded-xl h-64 animate-pulse border" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {allProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* ── Popular Brands ───────────────────────────── */}
      <section className="container mx-auto px-4 pb-14">
        <h2 className="text-xl font-black text-gray-800 mb-6">🏷️ Popular Brands</h2>
        {loading ? (
          <div className="flex flex-wrap gap-3">
            {[...Array(8)].map((_, i) => <div key={i} className="h-9 w-24 bg-gray-100 rounded-xl animate-pulse" />)}
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {brands.map((brand) => <BrandCard key={brand._id} brand={brand} />)}
          </div>
        )}
      </section>

    </div>
  );
}
