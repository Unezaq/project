import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';
import User from '@/models/User';
import { withAdmin } from '@/lib/middleware';

export const GET = withAdmin(async (req: NextRequest) => {
  try {
    await connectDB();

    const totalProducts = await Product.countDocuments({ active: true });
    const totalOrders = await Order.countDocuments();
    const totalCustomers = await User.countDocuments({ role: 'customer' });

    const orders = await Order.find({ paymentStatus: 'paid' });
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    const totalProfit = orders.reduce((sum, order) => sum + order.profit, 0);

    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('userId', 'name email');

    const topProducts = await Product.find({ active: true })
      .sort({ rating: -1, reviews: -1 })
      .limit(5);

    const ordersByStatus = await Order.aggregate([
      {
        $group: {
          _id: '$orderStatus',
          count: { $sum: 1 },
        },
      },
    ]);

    const last30Days = new Date();
    last30Days.setDate(last30Days.getDate() - 30);

    const recentRevenue = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: last30Days },
          paymentStatus: 'paid',
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          revenue: { $sum: '$totalAmount' },
          profit: { $sum: '$profit' },
          orders: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    return NextResponse.json(
      {
        success: true,
        stats: {
          totalProducts,
          totalOrders,
          totalCustomers,
          totalRevenue,
          totalProfit,
          recentOrders,
          topProducts,
          ordersByStatus,
          recentRevenue,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Get stats error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error', error: error.message },
      { status: 500 }
    );
  }
});
