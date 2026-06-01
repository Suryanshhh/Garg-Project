import React from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionText?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export default function EmptyState({
  icon = <ShoppingBag size={48} className="text-gray-300" />,
  title,
  description,
  actionText,
  actionHref,
  onActionClick
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 border border-dashed rounded-2xl bg-white max-w-md mx-auto my-12 animate-in fade-in duration-300">
      <div className="p-4 bg-gray-50 rounded-full mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 mb-6 max-w-xs leading-relaxed">{description}</p>
      
      {actionText && (
        <>
          {actionHref ? (
            <Link 
              href={actionHref}
              className="px-6 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition shadow-sm hover:shadow-md"
            >
              {actionText}
            </Link>
          ) : onActionClick ? (
            <button 
              onClick={onActionClick}
              className="px-6 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition shadow-sm hover:shadow-md"
            >
              {actionText}
            </button>
          ) : null}
        </>
      )}
    </div>
  );
}
