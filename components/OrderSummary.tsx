import React from 'react';
import { Truck, Package, Tag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface OrderSummaryProps {
  showCheckoutBtn?: boolean;
  onCheckout?: () => void;
  checkoutLoading?: boolean;
}

export default function OrderSummary({ showCheckoutBtn = false, onCheckout, checkoutLoading = false }: OrderSummaryProps) {
  const {
    cartSubtotal,
    couponDiscount,
    deliveryCharge,
    handlingFee,
    cartTotal,
    coupon,
    isServiceable,
    checkoutAddress
  } = useCart();

  const rows = [
    { label: 'Subtotal', value: `₹${cartSubtotal.toFixed(2)}`, icon: <Package size={14} /> },
    ...(coupon && couponDiscount > 0
      ? [{ label: `Coupon (${coupon.code})`, value: `-₹${couponDiscount.toFixed(2)}`, icon: <Tag size={14} />, highlight: true }]
      : []),
    {
      label: checkoutAddress ? 'Delivery Charge' : 'Delivery Charge',
      value: !checkoutAddress
        ? 'Add address'
        : isServiceable
          ? (deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge.toFixed(2)}`)
          : 'Not serviceable',
      icon: <Truck size={14} />,
      isUnserviceable: checkoutAddress && !isServiceable
    },
    { label: 'Handling Fee', value: `₹${handlingFee.toFixed(2)}`, icon: <Package size={14} /> },
  ];

  return (
    <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b bg-gray-50">
        <h3 className="text-sm font-extrabold text-gray-800 uppercase tracking-wide">Order Summary</h3>
      </div>
      <div className="px-5 py-4 space-y-3">
        {rows.map((row, i) => (
          <div key={i} className="flex items-center justify-between text-sm">
            <span className={`flex items-center gap-2 ${(row as any).highlight ? 'text-green-700 font-semibold' : 'text-gray-500'}`}>
              <span className={(row as any).highlight ? 'text-green-600' : 'text-gray-400'}>{row.icon}</span>
              {row.label}
            </span>
            <span className={`font-bold ${
              (row as any).highlight
                ? 'text-green-600'
                : (row as any).isUnserviceable
                  ? 'text-red-500'
                  : row.value === 'FREE'
                    ? 'text-green-600'
                    : 'text-gray-800'
            }`}>
              {row.value}
            </span>
          </div>
        ))}

        <div className="border-t pt-3 mt-3 flex items-center justify-between">
          <span className="text-base font-extrabold text-gray-800">Total</span>
          <span className="text-xl font-black text-green-700">₹{cartTotal.toFixed(2)}</span>
        </div>

        {couponDiscount > 0 && (
          <div className="bg-green-50 border border-green-100 rounded-lg px-3 py-2 text-xs font-semibold text-green-700">
            🎉 You save ₹{couponDiscount.toFixed(2)} with this order!
          </div>
        )}
      </div>

      {showCheckoutBtn && onCheckout && (
        <div className="px-5 pb-5">
          <button
            onClick={onCheckout}
            disabled={checkoutLoading || !isServiceable}
            className="w-full py-3.5 bg-green-600 text-white font-extrabold rounded-xl hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg text-sm tracking-wide"
          >
            {checkoutLoading ? 'Placing Order...' : 'Place Order →'}
          </button>
          {!isServiceable && checkoutAddress && (
            <p className="text-xs text-red-500 text-center mt-2">
              Sorry, we don't deliver to your area yet.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
