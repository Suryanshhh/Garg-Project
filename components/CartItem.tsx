'use client';

import React from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { CartItem as CartItemType, useCart } from '@/context/CartContext';
import QuantitySelector from './QuantitySelector';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const displayPrice = item.variant
    ? (item.variant.discountPrice ?? item.variant.price)
    : (item.product.discountPrice ?? item.product.price);

  const originalPrice = item.variant ? item.variant.price : item.product.price;
  const hasDiscount = displayPrice < originalPrice;
  const unitLabel = item.variant ? item.variant.unit : item.product.unit;
  const variantLabel = item.variant ? item.variant.variantName : '';

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-green-100 transition-all duration-200 shadow-sm hover:shadow-md group">
      {/* Product Image */}
      <Link href={`/products/${item.product.slug}`} className="shrink-0">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-lg overflow-hidden border">
          <img
            src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80'}
            alt={item.product.name}
            className="w-full h-full object-contain p-1.5"
          />
        </div>
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link href={`/products/${item.product.slug}`}>
          <h3 className="text-sm font-bold text-gray-800 line-clamp-2 leading-snug hover:text-green-600 transition">
            {item.product.name}
          </h3>
        </Link>
        <p className="text-xs text-gray-400 font-medium mt-0.5">
          {variantLabel ? `${variantLabel} · ` : ''}{unitLabel}
        </p>
        <div className="flex items-baseline gap-2 mt-1.5">
          <span className="text-sm font-extrabold text-gray-900">₹{displayPrice}</span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">₹{originalPrice}</span>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        <button
          onClick={() => removeFromCart(item.productId, item.variantId)}
          className="text-gray-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
          title="Remove item"
        >
          <Trash2 size={15} />
        </button>

        <QuantitySelector
          quantity={item.quantity}
          stock={item.variant?.stock}
          onIncrease={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
          onDecrease={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
          size="sm"
        />

        <span className="text-xs font-bold text-gray-600">
          = ₹{(displayPrice * item.quantity).toFixed(2)}
        </span>
      </div>
    </div>
  );
}
