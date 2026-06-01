'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import EmptyState from '@/components/EmptyState';
import { CategoryCard, BrandCard } from '@/components/CategoryCard';
import { ShoppingBag } from 'lucide-react';

const SORT_OPTIONS = [
  { label: 'Relevance', value: '' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Newest First', value: 'newest' },
  { label: 'Discount', value: 'discount' },
];

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || '');
  const [sortBy, setSortBy] = useState('');
  const [priceMax, setPriceMax] = useState('');

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [prodRes, catRes, brandRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/categories'),
          fetch('/api/brands'),
        ]);
        const [prodData, catData, brandData] = await Promise.all([
          prodRes.json(), catRes.json(), brandRes.json(),
        ]);
        if (prodData.success) setProducts(prodData.data);
        if (catData.success) setCategories(catData.data);
        if (brandData.success) setBrands(brandData.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Update filters from URL params when they change
  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
    setSelectedCategory(searchParams.get('category') || '');
    setSelectedBrand(searchParams.get('brand') || '');
  }, [searchParams]);

  const filteredProducts = useCallback(() => {
    let result = [...products];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.tags?.some((t: string) => t.toLowerCase().includes(q)) ||
          p.brand?.name?.toLowerCase().includes(q)
      );
    }

    if (selectedCategory) {
      result = result.filter(
        (p) => p.category?._id === selectedCategory || p.category === selectedCategory
      );
    }

    if (selectedBrand) {
      result = result.filter(
        (p) => p.brand?._id === selectedBrand || p.brand === selectedBrand
      );
    }

    if (priceMax) {
      result = result.filter((p) => (p.discountPrice ?? p.price) <= Number(priceMax));
    }

    switch (sortBy) {
      case 'price_asc':
        result.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
        break;
      case 'price_desc':
        result.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
        break;
      case 'discount':
        result.sort((a, b) => {
          const discA = a.discountPrice ? ((a.price - a.discountPrice) / a.price) : 0;
          const discB = b.discountPrice ? ((b.price - b.discountPrice) / b.price) : 0;
          return discB - discA;
        });
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
        break;
    }

    return result;
  }, [products, searchQuery, selectedCategory, selectedBrand, sortBy, priceMax]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedBrand('');
    setSortBy('');
    setPriceMax('');
  };

  const hasActiveFilters = searchQuery || selectedCategory || selectedBrand || sortBy || priceMax;
  const displayed = filteredProducts();

  return (
    <div className="container mx-auto px-4 py-6">

      {/* Page Title + Filter Toggle */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-black text-gray-800">All Products</h1>
          <p className="text-sm text-gray-500 mt-0.5">{displayed.length} item{displayed.length !== 1 ? 's' : ''} found</p>
        </div>
        <div className="flex items-center gap-3">
          {hasActiveFilters && (
            <button onClick={clearFilters}
              className="flex items-center gap-1.5 text-xs text-red-500 font-semibold hover:underline">
              <X size={13} /> Clear filters
            </button>
          )}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:border-green-400 hover:text-green-700 transition bg-white shadow-sm"
          >
            <SlidersHorizontal size={15} />
            Filters {showFilters ? '↑' : '↓'}
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-white border rounded-2xl p-5 mb-6 shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {/* Search */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Search</label>
            <input
              type="text"
              placeholder="Product name, tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Brand */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Brand</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
            >
              <option value="">All Brands</option>
              {brands.map((b) => (
                <option key={b._id} value={b._id}>{b.name}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Category Pills Row */}
      {!showFilters && categories.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-3 mb-5 snap-x">
          <button
            onClick={() => setSelectedCategory('')}
            className={`snap-start shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border transition ${
              !selectedCategory ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:border-green-400'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setSelectedCategory(selectedCategory === cat._id ? '' : cat._id)}
              className={`snap-start shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border transition ${
                selectedCategory === cat._id
                  ? 'bg-green-600 text-white border-green-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-green-400'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {/* Products Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-24">
          <LoadingSpinner size="lg" />
        </div>
      ) : displayed.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag size={48} className="text-gray-300" />}
          title="No products found"
          description="Try adjusting your search or filters to find what you're looking for."
          actionText="Clear Filters"
          onActionClick={clearFilters}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {displayed.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
