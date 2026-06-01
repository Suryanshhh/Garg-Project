'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import AddressForm from '@/components/AddressForm';
import PaymentMethodSelector from '@/components/PaymentMethodSelector';
import OrderSummary from '@/components/OrderSummary';
import CouponBox from '@/components/CouponBox';
import EmptyState from '@/components/EmptyState';
import { Address } from '@/context/CartContext';
import axios from 'axios';

type PaymentMethod = 'cod' | 'manual_upi' | 'razorpay';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cartItems, cartCount, cartSubtotal, cartTotal,
    coupon, couponDiscount, deliveryCharge, handlingFee,
    isServiceable, checkoutAddress, setCheckoutAddress,
    calculateFees, user, clearCart
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [upiTransactionId, setUpiTransactionId] = useState('');
  const [placing, setPlacing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<any>(null);
  const [error, setError] = useState('');

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      router.push('/login?redirect=/checkout');
    }
  }, [user, router]);

  // Calculate delivery on mount if address already exists
  useEffect(() => {
    if (checkoutAddress) {
      calculateFees(checkoutAddress);
    }
  }, []);

  if (cartCount === 0 && !orderSuccess) {
    return (
      <div className="container mx-auto px-4 py-10">
        <EmptyState
          icon={<ShoppingBag size={52} className="text-gray-300" />}
          title="Your cart is empty"
          description="Add some items to your cart before checking out."
          actionText="Shop Now"
          actionHref="/products"
        />
      </div>
    );
  }

  // Order Success State
  if (orderSuccess) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-lg text-center">
        <div className="bg-white border rounded-3xl p-10 shadow-sm">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-green-600" />
          </div>
          <h1 className="text-2xl font-black text-gray-800 mb-2">Order Placed! 🎉</h1>
          <p className="text-gray-500 text-sm mb-4">Your order has been placed successfully.</p>

          <div className="bg-gray-50 rounded-xl p-4 text-left mb-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Order Number</span>
              <span className="font-extrabold text-green-700">{orderSuccess.orderNumber}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Payment</span>
              <span className="font-bold capitalize">{orderSuccess.paymentMethod?.replace('_', ' ')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Amount Paid</span>
              <span className="font-extrabold text-gray-800">₹{orderSuccess.finalAmount}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/orders"
              className="flex-1 py-3 bg-green-600 text-white font-bold rounded-xl text-sm hover:bg-green-700 transition text-center">
              Track Order
            </Link>
            <Link href="/products"
              className="flex-1 py-3 border border-gray-200 text-gray-700 font-bold rounded-xl text-sm hover:bg-gray-50 transition text-center">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    if (!checkoutAddress) {
      setError('Please fill in your delivery address and check delivery availability.');
      return;
    }
    if (!checkoutAddress.fullName || !checkoutAddress.phone || !checkoutAddress.city) {
      setError('Please complete all required address fields.');
      return;
    }
    if (paymentMethod === 'manual_upi' && !upiTransactionId.trim()) {
      setError('Please enter your UPI Transaction ID.');
      return;
    }
    if (!isServiceable) {
      setError('Sorry, delivery is not available to your location.');
      return;
    }

    setError('');
    setPlacing(true);

    try {
      const orderItems = cartItems.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
        priceAtTime: item.priceAtTime,
      }));

      const res = await axios.post('/api/orders', {
        customerDetails: {
          name: user?.name || checkoutAddress.fullName,
          email: user?.email || '',
          phone: checkoutAddress.phone,
        },
        items: orderItems,
        subtotal: cartSubtotal,
        couponCode: coupon?.code,
        couponDiscount,
        deliveryCharge,
        handlingFee,
        finalAmount: cartTotal,
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
        manualUpiTransactionId: upiTransactionId || undefined,
        deliveryAddress: checkoutAddress,
        distanceFromShop: undefined,
      });

      if (res.data?.success) {
        clearCart();
        setOrderSuccess(res.data.order);
      } else {
        setError(res.data?.error || 'Failed to place order. Please try again.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-black text-gray-800 mb-6">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Address + Payment */}
        <div className="lg:col-span-2 space-y-6">

          {/* Delivery Address */}
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <h2 className="text-sm font-extrabold text-gray-700 uppercase tracking-wide mb-5 flex items-center gap-2">
              <span className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-black">1</span>
              Delivery Address
            </h2>
            <AddressForm
              initialAddress={checkoutAddress || (user?.addresses?.[0]) || undefined}
              onAddressChange={(addr: Address) => setCheckoutAddress(addr)}
              onCalculateDelivery={async (addr: Address) => {
                setCheckoutAddress(addr);
                await calculateFees(addr);
              }}
            />
          </div>

          {/* Coupon */}
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <h2 className="text-sm font-extrabold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-black">2</span>
              Coupon / Discount
            </h2>
            <CouponBox />
          </div>

          {/* Payment Method */}
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <h2 className="text-sm font-extrabold text-gray-700 uppercase tracking-wide mb-5 flex items-center gap-2">
              <span className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-black">3</span>
              Payment Method
            </h2>
            <PaymentMethodSelector
              selected={paymentMethod}
              onChange={setPaymentMethod}
              upiTransactionId={upiTransactionId}
              onUpiTransactionIdChange={setUpiTransactionId}
              isCODAvailable={true}
              isManualUpiAvailable={true}
              isRazorpayAvailable={false}
            />
          </div>
        </div>

        {/* Right: Order Summary + Place Order */}
        <div className="space-y-4">
          {/* Item List Summary */}
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-extrabold text-gray-700 uppercase tracking-wide mb-3">
              Items ({cartCount})
            </h3>
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {cartItems.map((item) => {
                const price = item.variant?.discountPrice ?? item.variant?.price ?? item.product.discountPrice ?? item.product.price;
                return (
                  <div key={`${item.productId}-${item.variantId}`} className="flex items-center gap-3">
                    <img
                      src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=60&q=80'}
                      alt={item.product.name}
                      className="w-10 h-10 object-contain bg-gray-50 rounded-lg border p-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-gray-700 line-clamp-1">{item.product.name}</p>
                      <p className="text-[10px] text-gray-400">x{item.quantity}</p>
                    </div>
                    <span className="text-xs font-extrabold text-gray-800 shrink-0">₹{(price * item.quantity).toFixed(0)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Summary with place order button */}
          <OrderSummary
            showCheckoutBtn={true}
            onCheckout={handlePlaceOrder}
            checkoutLoading={placing}
          />

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 font-medium">
              ⚠️ {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
