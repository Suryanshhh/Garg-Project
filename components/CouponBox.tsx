'use client';

import React, { useState } from 'react';
import { Tag, CheckCircle2, XCircle, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CouponBox() {
  const { coupon, applyCouponCode, removeCouponCode, cartSubtotal } = useCart();
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleApply = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setStatus(null);
    const result = await applyCouponCode(code.trim());
    setStatus({ type: result.success ? 'success' : 'error', message: result.message });
    if (result.success) setCode('');
    setLoading(false);
  };

  if (coupon) {
    return (
      <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-xl">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={18} className="text-green-600 shrink-0" />
          <div>
            <p className="text-xs font-black text-green-700 uppercase tracking-wider">{coupon.code}</p>
            <p className="text-xs text-green-600">
              {coupon.discountType === 'flat'
                ? `₹${coupon.discountValue} off applied`
                : `${coupon.discountValue}% off applied`}
            </p>
          </div>
        </div>
        <button
          onClick={removeCouponCode}
          className="p-1 text-green-600 hover:text-red-500 hover:bg-red-50 rounded-full transition"
          title="Remove coupon"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Enter coupon code (e.g. WELCOME10)"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === 'Enter' && handleApply()}
            className="w-full pl-8 pr-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 uppercase font-semibold placeholder:normal-case placeholder:font-normal"
          />
        </div>
        <button
          onClick={handleApply}
          disabled={loading || !code.trim()}
          className="px-4 py-2.5 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
        >
          {loading ? '...' : 'Apply'}
        </button>
      </div>

      {status && (
        <div className={`flex items-center gap-2 text-xs px-3 py-2 rounded-lg font-medium ${
          status.type === 'success'
            ? 'bg-green-50 text-green-700 border border-green-200'
            : 'bg-red-50 text-red-600 border border-red-200'
        }`}>
          {status.type === 'success'
            ? <CheckCircle2 size={13} />
            : <XCircle size={13} />
          }
          {status.message}
        </div>
      )}

      <p className="text-[10px] text-gray-400 text-center">
        Try: <button onClick={() => setCode('WELCOME10')} className="text-green-600 font-semibold hover:underline">WELCOME10</button>
        {' · '}
        <button onClick={() => setCode('FREE50')} className="text-green-600 font-semibold hover:underline">FREE50</button>
        {' · '}
        <button onClick={() => setCode('GROCERY20')} className="text-green-600 font-semibold hover:underline">GROCERY20</button>
      </p>
    </div>
  );
}
