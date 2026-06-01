import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Truck, RefreshCw, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t pt-12 pb-6 mt-auto">
      <div className="container mx-auto px-4">
        {/* Core Store Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-gray-800 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4">
            <div className="p-3 bg-gray-800 text-green-400 rounded-full">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Superfast Delivery</h4>
              <p className="text-sm text-gray-400 mt-1">Get your groceries delivered to your doorstep in minutes.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4">
            <div className="p-3 bg-gray-800 text-yellow-400 rounded-full">
              <Award size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Best Prices & Offers</h4>
              <p className="text-sm text-gray-400 mt-1">Cheaper than your local supermarket with excellent discount deals.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4">
            <div className="p-3 bg-gray-800 text-blue-400 rounded-full">
              <RefreshCw size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Easy Returns</h4>
              <p className="text-sm text-gray-400 mt-1">Not satisfied? Return items at your doorstep easily.</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-10">
          <div>
            <h3 className="text-lg font-bold text-white mb-4">GargShop</h3>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Your one-stop quick commerce destination for fresh grocery, snack cravings, dairy staples, and daily eatable products.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/products" className="hover:text-green-400 transition">All Products</Link></li>
              <li><Link href="/products?category=cat_chips" className="hover:text-green-400 transition">Chips & Namkeen</Link></li>
              <li><Link href="/products?category=cat_dairy" className="hover:text-green-400 transition">Dairy & Milk</Link></li>
              <li><Link href="/products?category=cat_drinks" className="hover:text-green-400 transition">Soft Drinks & Juices</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Customer Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/orders" className="hover:text-green-400 transition">Track My Order</Link></li>
              <li><Link href="/cart" className="hover:text-green-400 transition">My Shopping Cart</Link></li>
              <li><a href="#" className="hover:text-green-400 transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Store</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center">
                <MapPin size={16} className="text-green-400 mr-2 shrink-0" />
                <span>123 Main Street, Delhi, India</span>
              </li>
              <li className="flex items-center">
                <Phone size={16} className="text-green-400 mr-2 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail size={16} className="text-green-400 mr-2 shrink-0" />
                <span>contact@gargshop.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* copyright section */}
        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} GargShop. All rights reserved.</p>
          <div className="flex space-x-4">
            <span className="text-gray-600">Created for local delivery. Powered by Next.js & MongoDB Atlas.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
