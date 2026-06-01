'use client';

import React from 'react';
import { CreditCard, Truck, Smartphone } from 'lucide-react';

type PaymentMethod = 'cod' | 'manual_upi' | 'razorpay';

interface PaymentMethodSelectorProps {
  selected: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
  upiTransactionId?: string;
  onUpiTransactionIdChange?: (id: string) => void;
  isCODAvailable?: boolean;
  isRazorpayAvailable?: boolean;
  isManualUpiAvailable?: boolean;
}

const methods = [
  {
    key: 'cod' as PaymentMethod,
    label: 'Cash on Delivery',
    desc: 'Pay with cash when your order arrives',
    icon: <Truck size={20} />,
    availKey: 'isCODAvailable',
    color: 'yellow',
  },
  {
    key: 'manual_upi' as PaymentMethod,
    label: 'UPI / Bank Transfer',
    desc: 'Pay via UPI app and share transaction ID',
    icon: <Smartphone size={20} />,
    availKey: 'isManualUpiAvailable',
    color: 'purple',
  },
  {
    key: 'razorpay' as PaymentMethod,
    label: 'Pay Online (Razorpay)',
    desc: 'Cards, Netbanking, UPI via Razorpay gateway',
    icon: <CreditCard size={20} />,
    availKey: 'isRazorpayAvailable',
    color: 'blue',
  },
];

const colorMap: Record<string, string> = {
  yellow: 'border-yellow-400 bg-yellow-50 text-yellow-700',
  purple: 'border-purple-400 bg-purple-50 text-purple-700',
  blue: 'border-blue-400 bg-blue-50 text-blue-700',
};

export default function PaymentMethodSelector({
  selected,
  onChange,
  upiTransactionId = '',
  onUpiTransactionIdChange,
  isCODAvailable = true,
  isRazorpayAvailable = false,
  isManualUpiAvailable = false,
}: PaymentMethodSelectorProps) {
  const availMap: Record<string, boolean> = {
    isCODAvailable,
    isManualUpiAvailable,
    isRazorpayAvailable,
  };

  const availableMethods = methods.filter((m) => availMap[m.availKey]);
  // Always show COD as fallback if none are enabled
  const displayMethods = availableMethods.length > 0 ? availableMethods : [methods[0]];

  return (
    <div className="space-y-3">
      {displayMethods.map((method) => {
        const isSelected = selected === method.key;
        return (
          <label
            key={method.key}
            className={`flex items-start gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
              isSelected ? colorMap[method.color] : 'border-gray-100 bg-white hover:border-gray-200'
            }`}
          >
            <input
              type="radio"
              name="paymentMethod"
              value={method.key}
              checked={isSelected}
              onChange={() => onChange(method.key)}
              className="mt-0.5 accent-green-600"
            />
            <div className={`p-2 rounded-lg ${isSelected ? 'bg-white/60' : 'bg-gray-50'}`}>
              {method.icon}
            </div>
            <div className="flex-1">
              <p className="text-sm font-extrabold text-gray-800">{method.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{method.desc}</p>

              {/* UPI Transaction ID input */}
              {method.key === 'manual_upi' && isSelected && (
                <div className="mt-3">
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">
                    UPI Transaction ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 123456789012"
                    value={upiTransactionId}
                    onChange={(e) => onUpiTransactionIdChange?.(e.target.value)}
                    className="w-full px-3 py-2 border border-purple-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                  />
                  <p className="text-[10px] text-purple-600 mt-1">
                    Please pay to our UPI ID and enter the transaction reference number above.
                  </p>
                </div>
              )}

              {/* Razorpay mock note */}
              {method.key === 'razorpay' && isSelected && (
                <div className="mt-2 text-[10px] bg-blue-100 text-blue-700 rounded-lg px-3 py-2 font-medium">
                  ℹ️ Online payment integration coming soon. Orders placed via this method will be manually confirmed.
                </div>
              )}
            </div>
          </label>
        );
      })}
    </div>
  );
}
