'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Stats {
  totalProducts: number;
  totalOrders: number;
  totalCustomers: number;
  totalRevenue: number;
  totalProfit: number;
  recentOrders: any[];
  topProducts: any[];
}

export default function AdminDashboard() {
  const { token, isAdmin } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token || !isAdmin) {
      router.push('/login');
      return;
    }
    fetchStats();
  }, [token, isAdmin]);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-white">Admin Dashboard</h1>
          <div className="flex space-x-4">
            <Link
              href="/admin/products"
              className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              Manage Products
            </Link>
            <Link
              href="/admin/settings"
              className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              Settings
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-6">
            <div className="text-blue-300 text-sm font-semibold mb-2">Total Products</div>
            <div className="text-white text-3xl font-bold">{stats?.totalProducts || 0}</div>
          </div>
          <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-lg p-6">
            <div className="text-green-300 text-sm font-semibold mb-2">Total Orders</div>
            <div className="text-white text-3xl font-bold">{stats?.totalOrders || 0}</div>
          </div>
          <div className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-lg p-6">
            <div className="text-purple-300 text-sm font-semibold mb-2">Total Revenue</div>
            <div className="text-white text-3xl font-bold">${stats?.totalRevenue.toFixed(2) || '0.00'}</div>
          </div>
          <div className="bg-gradient-to-br from-yellow-900 to-yellow-800 rounded-lg p-6">
            <div className="text-yellow-300 text-sm font-semibold mb-2">Total Profit</div>
            <div className="text-white text-3xl font-bold">${stats?.totalProfit.toFixed(2) || '0.00'}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-white text-2xl font-bold mb-6">Recent Orders</h2>
            <div className="space-y-4">
              {stats?.recentOrders.slice(0, 5).map((order) => (
                <div key={order._id} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                  <div>
                    <div className="text-white font-semibold">{order.orderNumber}</div>
                    <div className="text-gray-400 text-sm">{new Date(order.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-bold">${order.totalAmount.toFixed(2)}</div>
                    <div className={`text-sm ${
                      order.orderStatus === 'delivered' ? 'text-green-400' :
                      order.orderStatus === 'cancelled' ? 'text-red-400' :
                      'text-yellow-400'
                    }`}>
                      {order.orderStatus}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-white text-2xl font-bold mb-6">Top Products</h2>
            <div className="space-y-4">
              {stats?.topProducts.map((product) => (
                <div key={product._id} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                  <div className="flex-1">
                    <div className="text-white font-semibold">{product.name}</div>
                    <div className="text-gray-400 text-sm">{product.category}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-bold">${product.sellingPrice.toFixed(2)}</div>
                    <div className="text-yellow-400 text-sm">★ {product.rating.toFixed(1)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
