'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Search, LogOut, ClipboardList, Shield } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

export default function Header() {
  const { cartCount, user, logoutUser } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="text-2xl font-black text-green-600 tracking-tight flex items-center shrink-0">
          Garg<span className="text-yellow-500">Shop</span>
        </Link>
        
        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-xl mx-8 relative">
          <input 
            type="text" 
            placeholder="Search for snacks, dairy, drinks..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm transition"
          />
          <button type="submit" className="absolute right-3 top-2.5 text-gray-400 hover:text-green-600">
            <Search size={18} />
          </button>
        </form>

        {/* Action Controls */}
        <div className="flex items-center space-x-6 relative">
          {/* User Profile / Login */}
          {user ? (
            <div className="relative">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-2 text-gray-700 hover:text-green-600 font-medium text-sm focus:outline-none py-1"
              >
                <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold text-xs uppercase border border-green-200">
                  {user.name?.charAt(0) || 'U'}
                </div>
                <span className="hidden sm:inline max-w-[100px] truncate">{user.name}</span>
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="px-4 py-2 border-b text-xs text-gray-500 truncate">
                    Logged in as <span className="font-semibold text-gray-700">{user.email}</span>
                  </div>
                  {user.role === 'admin' && (
                    <Link 
                      href="/admin" 
                      onClick={() => setShowDropdown(false)}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600"
                    >
                      <Shield className="mr-2" size={16} />
                      Admin Panel
                    </Link>
                  )}
                  <Link 
                    href="/orders" 
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600"
                  >
                    <ClipboardList className="mr-2" size={16} />
                    My Orders
                  </Link>
                  <button 
                    onClick={() => {
                      setShowDropdown(false);
                      logoutUser();
                    }}
                    className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="mr-2" size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className="flex items-center text-gray-600 hover:text-green-600 font-medium text-sm transition">
              <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center border mr-2">
                <User size={16} />
              </div>
              <span className="hidden sm:inline">Login</span>
            </Link>
          )}

          {/* Cart Icon */}
          <Link href="/cart" className="flex items-center text-gray-600 hover:text-green-600 font-medium relative transition">
            <div className="relative p-1.5 bg-gray-50 rounded-full hover:bg-green-50 border border-gray-100">
              <ShoppingCart size={20} className="text-gray-700 hover:text-green-600" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-400 text-green-900 text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border border-white shadow-sm scale-100 animate-in zoom-in duration-200">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden lg:flex flex-col text-left ml-2.5">
              <span className="text-[10px] text-gray-400 font-semibold uppercase leading-none">My Cart</span>
              <span className="text-xs font-bold text-gray-800 leading-tight">Items: {cartCount}</span>
            </div>
          </Link>
        </div>
      </div>
      
      {/* Mobile Search Bar Row */}
      <div className="md:hidden px-4 pb-3 border-t pt-2 bg-gray-50">
        <form onSubmit={handleSearchSubmit} className="relative w-full">
          <input 
            type="text" 
            placeholder="Search for snacks, dairy, drinks..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-10 py-1.5 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-xs transition"
          />
          <button type="submit" className="absolute right-3 top-2 text-gray-400">
            <Search size={14} />
          </button>
        </form>
      </div>
    </header>
  );
}
