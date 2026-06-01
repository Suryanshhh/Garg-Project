import { LayoutDashboard, ShoppingBag, Package, Tag, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white hidden md:flex flex-col">
        <div className="p-4 bg-gray-950 border-b border-gray-800">
          <Link href="/admin" className="text-xl font-black text-green-500">
            Admin<span className="text-white">Panel</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin" className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg">
            <LayoutDashboard className="mr-3" size={20} /> Dashboard
          </Link>
          <Link href="/admin/orders" className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg">
            <ShoppingBag className="mr-3" size={20} /> Orders
          </Link>
          <Link href="/admin/products" className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg">
            <Package className="mr-3" size={20} /> Products
          </Link>
          <Link href="/admin/coupons" className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg">
            <Tag className="mr-3" size={20} /> Coupons
          </Link>
          <Link href="/admin/settings" className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg">
            <Settings className="mr-3" size={20} /> Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button className="flex items-center px-4 py-2 w-full text-red-400 hover:bg-gray-800 rounded-lg">
            <LogOut className="mr-3" size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="bg-white shadow-sm h-16 flex items-center px-6">
          <h2 className="text-xl font-semibold text-gray-800">Admin Dashboard</h2>
        </header>
        <div className="flex-1 p-6 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
