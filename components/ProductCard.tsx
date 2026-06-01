'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import QuantitySelector from './QuantitySelector';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    images: string[];
    variants: any[];
    price: number;
    discountPrice?: number;
    stock: number;
    unit: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { cartItems, addToCart, updateQuantity } = useCart();
  
  // Set default variant if available, otherwise mock a single variant structure from product base fields
  const hasVariants = product.variants && product.variants.length > 0;
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  
  const currentVariant = hasVariants 
    ? product.variants[selectedVariantIndex] 
    : {
        _id: undefined,
        variantName: 'Standard',
        unit: product.unit,
        price: product.price,
        discountPrice: product.discountPrice,
        stock: product.stock
      };

  // Pricing details
  const price = currentVariant.price;
  const discountPrice = currentVariant.discountPrice;
  const hasDiscount = discountPrice !== undefined && discountPrice < price;
  const activePrice = hasDiscount ? discountPrice : price;
  
  // Discount percentage
  const discountPercentage = hasDiscount 
    ? Math.round(((price - discountPrice) / price) * 100)
    : 0;

  // Find if current product/variant is in cart
  const cartItem = cartItems.find(
    (item) => item.productId === product._id && item.variantId === currentVariant._id
  );

  const stockAvailable = currentVariant.stock ?? 0;
  const isOutOfStock = stockAvailable <= 0;

  return (
    <div className="group relative bg-white border border-gray-100 hover:border-green-200 rounded-xl p-3 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 w-full animate-in fade-in zoom-in-95 duration-200">
      
      {/* Discount Badge */}
      {hasDiscount && (
        <div className="absolute top-2.5 left-2.5 bg-green-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded shadow-sm z-10 uppercase tracking-wider">
          {discountPercentage}% OFF
        </div>
      )}

      {/* Product Image and Links */}
      <Link href={`/products/${product.slug}`} className="block relative aspect-square bg-gray-50 rounded-lg overflow-hidden mb-3">
        <img 
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=200&q=80'} 
          alt={product.name}
          className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px] flex items-center justify-center">
            <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded border border-red-200">
              OUT OF STOCK
            </span>
          </div>
        )}
      </Link>

      {/* Product Details */}
      <div className="flex-1 flex flex-col">
        {/* Brand */}
        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">
          {/* @ts-ignore */}
          {product.brand?.name || 'Local Grocery'}
        </span>
        
        {/* Name */}
        <Link 
          href={`/products/${product.slug}`}
          className="text-xs sm:text-sm font-bold text-gray-800 line-clamp-2 hover:text-green-600 mb-1.5 min-h-[36px] leading-tight"
        >
          {product.name}
        </Link>

        {/* Variant Picker (If has multiple variants) */}
        {hasVariants && product.variants.length > 1 ? (
          <div className="mb-2">
            <select
              value={selectedVariantIndex}
              onChange={(e) => setSelectedVariantIndex(Number(e.target.value))}
              className="w-full py-1 px-2 border rounded-md text-[10px] sm:text-xs font-semibold bg-gray-50 focus:outline-none focus:ring-1 focus:ring-green-500 cursor-pointer"
            >
              {product.variants.map((v, idx) => (
                <option key={v._id || idx} value={idx}>
                  {v.variantName} ({v.unit})
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="text-[11px] font-medium text-gray-400 mb-2">
            {currentVariant.unit}
          </div>
        )}

        {/* Stock Alert Label */}
        {!isOutOfStock && stockAvailable > 0 && stockAvailable < 5 && (
          <div className="text-[10px] font-semibold text-orange-600 mb-2">
            Only {stockAvailable} left!
          </div>
        )}
      </div>

      {/* Pricing & Cart Action */}
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
        <div className="flex flex-col">
          {hasDiscount && (
            <span className="text-[10px] text-gray-400 line-through leading-none mb-0.5">
              ₹{price}
            </span>
          )}
          <span className="text-sm sm:text-base font-extrabold text-gray-800">
            ₹{activePrice}
          </span>
        </div>

        {/* Cart Trigger */}
        {isOutOfStock ? (
          <button
            disabled
            className="px-3 py-1.5 bg-gray-100 text-gray-400 border rounded-lg text-xs font-bold cursor-not-allowed"
          >
            Add
          </button>
        ) : cartItem ? (
          <QuantitySelector
            quantity={cartItem.quantity}
            stock={stockAvailable}
            onIncrease={() => updateQuantity(product._id, currentVariant._id, cartItem.quantity + 1)}
            onDecrease={() => updateQuantity(product._id, currentVariant._id, cartItem.quantity - 1)}
            size="sm"
          />
        ) : (
          <button
            onClick={() => addToCart(product, hasVariants ? currentVariant : undefined)}
            className="flex items-center space-x-1 px-3.5 py-1.5 border border-green-200 text-green-700 bg-green-50 rounded-lg text-xs font-black hover:bg-green-600 hover:text-white hover:border-transparent transition-all duration-200 active:scale-95 shadow-sm"
          >
            <span>ADD</span>
            <Plus size={12} className="stroke-[3]" />
          </button>
        )}
      </div>

    </div>
  );
}
