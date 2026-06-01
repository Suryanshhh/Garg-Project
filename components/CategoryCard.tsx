import React from 'react';
import Link from 'next/link';

interface CategoryCardProps {
  category: {
    _id: string;
    name: string;
    image?: string;
  };
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link 
      href={`/products?category=${category._id}`}
      className="group flex flex-col items-center p-3 rounded-2xl bg-white border border-gray-50 hover:border-green-100 hover:shadow-md transition-all duration-300 text-center select-none"
    >
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-green-50/50 p-2 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform duration-300">
        <img 
          src={category.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80'} 
          alt={category.name}
          className="w-full h-full object-contain"
        />
      </div>
      <span className="text-xs sm:text-sm font-extrabold text-gray-700 group-hover:text-green-600 transition line-clamp-1 max-w-[100px] leading-tight">
        {category.name}
      </span>
    </Link>
  );
}

interface BrandCardProps {
  brand: {
    _id: string;
    name: string;
  };
}

export function BrandCard({ brand }: BrandCardProps) {
  return (
    <Link 
      href={`/products?brand=${brand._id}`}
      className="inline-block px-4 py-2 border border-gray-200 hover:border-green-500 hover:bg-green-50/30 rounded-xl text-xs sm:text-sm font-bold text-gray-600 hover:text-green-600 transition-all duration-200 shadow-sm"
    >
      {brand.name}
    </Link>
  );
}
