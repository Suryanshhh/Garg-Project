import React from 'react';
import { Plus, Minus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  stock?: number;
}

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  size = 'md',
  className = '',
  stock
}: QuantitySelectorProps) {
  const sizeClasses = {
    sm: {
      btn: 'p-1 text-xs',
      text: 'px-2 text-xs font-semibold',
      container: 'h-8'
    },
    md: {
      btn: 'p-1.5 text-sm',
      text: 'px-3 text-sm font-bold',
      container: 'h-10'
    },
    lg: {
      btn: 'p-2 text-base',
      text: 'px-4 text-base font-extrabold',
      container: 'h-12'
    }
  };

  const isMaxStock = stock !== undefined && quantity >= stock;

  return (
    <div className={`inline-flex items-center border border-green-200 bg-green-50 text-green-700 rounded-lg overflow-hidden select-none ${sizeClasses[size].container} ${className}`}>
      <button 
        type="button"
        onClick={onDecrease}
        className={`hover:bg-green-100 text-green-700 transition active:scale-95 ${sizeClasses[size].btn}`}
      >
        <Minus size={size === 'sm' ? 14 : size === 'md' ? 16 : 18} />
      </button>
      
      <span className={`text-center min-w-[28px] ${sizeClasses[size].text}`}>
        {quantity}
      </span>
      
      <button 
        type="button"
        onClick={onIncrease}
        disabled={isMaxStock}
        className={`hover:bg-green-100 text-green-700 transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses[size].btn}`}
      >
        <Plus size={size === 'sm' ? 14 : size === 'md' ? 16 : 18} />
      </button>
    </div>
  );
}
