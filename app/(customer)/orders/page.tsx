'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Package, Clock, Truck, CheckCircle2, XCircle, ClipboardList } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import LoadingSpinner from '@/components/LoadingSpinner';
import EmptyState from '@/components/EmptyState';
import axios from 'axios';

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  placed:           { label: 'Order Placed',       color: 'bg-blue-100 text-blue-700',    icon: <Package size={14} /> },
  confirmed:        { label: 'Confirmed',           color: 'bg-purple-100 text-purple-700', icon: <CheckCircle2 size={14} /> },
  packed:           { label: 'Packed',              color: 'bg-yellow-100 text-yellow-700', icon: <Package size={14} /> },
  out_for_delivery: { label: 'Out for Delivery',   color: 'bg-orange-100 text-orange-700', icon: <Truck size={14} /> },
  delivered:        { label: 'Delivered',           color: 'bg-green-100 text-green-700',  icon: <CheckCircle2 size={14} /> },
  cancelled:        { label: 'Cancelled',           color: 'bg-red-100 text-red-600',      icon: <XCircle size={14} /> },
};

export default function OrdersPage() {
  const { user } = useCart();
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      router.push('/login?redirect=/orders');
      return;
    }
    const fetchOrders = async () => {
      try {
        const res = await axios.get('/api/orders');
        if (res.data?.success) {
          setOrders(res.data.orders);
        }
      } catch (err: any) {
        setError('Failed to load your orders. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="flex items-center gap-3 mb-7">
        <ClipboardList size={24} className="text-green-600" />
        <h1 className="text-2xl font-black text-gray-800">My Orders</h1>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <LoadingSpinner size="lg" />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-5 py-4 font-medium">
          ⚠️ {error}
        </div>
      ) : orders.length === 0 ? (
        <EmptyState
          icon={<ClipboardList size={52} className="text-gray-300" />}
          title="No orders yet"
          description="You haven't placed any orders. Start shopping and your orders will appear here!"
          actionText="Shop Now"
          actionHref="/products"
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const statusCfg = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG.placed;
            const orderDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric', month: 'short', year: 'numeric'
            });
            const orderTime = new Date(order.createdAt).toLocaleTimeString('en-IN', {
              hour: '2-digit', minute: '2-digit'
            });

            return (
              <div
                key={order._id}
                className="bg-white border border-gray-100 hover:border-green-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-gray-50">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-black text-gray-800 tracking-wide">
                        #{order.orderNumber}
                      </span>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${statusCfg.color}`}>
                        {statusCfg.icon}
                        {statusCfg.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-400">
                      <Clock size={11} />
                      {orderDate} at {orderTime}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xl font-black text-green-700">₹{order.finalAmount}</div>
                    <div className="text-[10px] text-gray-400 capitalize font-medium">
                      {order.paymentMethod?.replace('_', ' ')} · {order.paymentStatus}
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2 mb-4">
                  {order.items?.slice(0, 3).map((item: any, i: number) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-gray-50 rounded-lg border flex items-center justify-center shrink-0">
                        <Package size={14} className="text-gray-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-gray-700 font-semibold text-xs line-clamp-1">
                          Item × {item.quantity}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-gray-600 shrink-0">
                        ₹{(item.priceAtTime * item.quantity).toFixed(0)}
                      </span>
                    </div>
                  ))}
                  {order.items?.length > 3 && (
                    <p className="text-xs text-gray-400 pl-11">+{order.items.length - 3} more item(s)</p>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="bg-gray-50 rounded-xl px-4 py-3 text-xs grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div>
                    <span className="text-gray-400">Subtotal</span>
                    <p className="font-bold text-gray-700">₹{order.subtotal}</p>
                  </div>
                  {order.couponDiscount > 0 && (
                    <div>
                      <span className="text-gray-400">Coupon</span>
                      <p className="font-bold text-green-600">-₹{order.couponDiscount}</p>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-400">Delivery</span>
                    <p className="font-bold text-gray-700">
                      {order.deliveryCharge === 0 ? 'FREE' : `₹${order.deliveryCharge}`}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400">Total</span>
                    <p className="font-extrabold text-gray-800">₹{order.finalAmount}</p>
                  </div>
                </div>

                {/* Delivery Address */}
                {order.deliveryAddress && (
                  <div className="mt-3 flex items-start gap-2 text-xs text-gray-400">
                    <Truck size={12} className="mt-0.5 text-green-500 shrink-0" />
                    <span className="line-clamp-1">
                      Deliver to: {order.deliveryAddress.fullName}, {order.deliveryAddress.flatHouseNo}, {order.deliveryAddress.city} — {order.deliveryAddress.pincode}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
