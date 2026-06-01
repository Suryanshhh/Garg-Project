'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingCart, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import CartItem from '@/components/CartItem';
import CouponBox from '@/components/CouponBox';
import OrderSummary from '@/components/OrderSummary';
import EmptyState from '@/components/EmptyState';

export default function CartPage() {
  const { cartItems, cartCount, clearCart, user } = useCart();

  if (cartCount === 0) {
    return (
      <div className="container mx-auto px-4 py-10">
        <EmptyState
          icon={<ShoppingCart size={52} className="text-gray-300" />}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Browse our fresh groceries and snacks!"
          actionText="Shop Now"
          actionHref="/products"
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black text-gray-800">
          My Cart <span className="text-base font-bold text-gray-400">({cartCount} items)</span>
        </h1>
        <button
          onClick={clearCart}
          className="text-xs text-red-500 font-semibold hover:underline"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3">
          {cartItems.map((item) => (
            <CartItem key={`${item.productId}-${item.variantId}`} item={item} />
          ))}

          {/* Continue Shopping */}
          <Link
            href="/products"
            className="flex items-center gap-2 text-sm text-green-600 font-bold hover:underline pt-2"
          >
            <ShoppingBag size={15} /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary + Coupon */}
        <div className="space-y-4">
          {/* Coupon Box */}
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-extrabold text-gray-700 uppercase tracking-wide mb-4">
              Apply Coupon
            </h3>
            <CouponBox />
          </div>

          {/* Order Summary */}
          <OrderSummary />

          {/* Proceed to Checkout */}
          <div className="space-y-3">
            {user ? (
              <Link
                href="/checkout"
                className="flex items-center justify-center gap-2 w-full py-4 bg-green-600 text-white font-extrabold rounded-xl hover:bg-green-700 transition shadow-md hover:shadow-lg text-sm"
              >
                Proceed to Checkout <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link
                  href="/login?redirect=/checkout"
                  className="flex items-center justify-center gap-2 w-full py-4 bg-green-600 text-white font-extrabold rounded-xl hover:bg-green-700 transition shadow-md text-sm"
                >
                  Login to Checkout <ArrowRight size={16} />
                </Link>
                <p className="text-center text-xs text-gray-400">
                  Your cart is saved — login anytime to complete your order.
                </p>
              </>
            )}
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-6 pt-2">
            {['🔒 Secure', '🚀 Fast Delivery', '💯 Genuine'].map((badge) => (
              <span key={badge} className="text-[10px] text-gray-400 font-semibold">{badge}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
