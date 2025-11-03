'use client';

import Link from 'next/link';
import { useCart } from '@/lib/context/CartContext';
import { useAuth } from '@/lib/context/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const { cartCount } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <nav className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-2xl font-bold text-white hover:text-gray-300 transition">
              DropShop
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link href="/" className="text-gray-300 hover:text-white transition">
                Home
              </Link>
              <Link href="/?category=Electronics" className="text-gray-300 hover:text-white transition">
                Electronics
              </Link>
              <Link href="/?category=Fashion" className="text-gray-300 hover:text-white transition">
                Fashion
              </Link>
              <Link href="/?category=Home" className="text-gray-300 hover:text-white transition">
                Home & Living
              </Link>
            </div>
          </div>

          <form onSubmit={handleSearch} className="hidden md:block flex-1 max-w-md mx-8">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 transition"
            />
          </form>

          <div className="flex items-center space-x-6">
            {isAdmin && (
              <Link href="/admin/dashboard" className="text-gray-300 hover:text-white transition">
                Admin
              </Link>
            )}
            <Link href="/cart" className="relative text-gray-300 hover:text-white transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-300 text-sm">{user.name}</span>
                <button
                  onClick={logout}
                  className="text-gray-300 hover:text-white transition text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login" className="text-gray-300 hover:text-white transition">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
