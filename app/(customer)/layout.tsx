'use client';

import React from 'react';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Reusable Global Header */}
        <Header />

        {/* Main Store Content Area */}
        <main className="flex-1">
          {children}
        </main>

        {/* Reusable Global Footer */}
        <Footer />
      </div>
    </CartProvider>
  );
}
