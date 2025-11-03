import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import Settings from '@/models/Settings';
import { withAdmin } from '@/lib/middleware';
import axios from 'axios';

export const POST = withAdmin(async (req: NextRequest) => {
  try {
    await connectDB();

    const settings = await Settings.findOne();

    if (!settings || !settings.supplierApiUrl || !settings.supplierApiKey) {
      return NextResponse.json(
        { success: false, message: 'Supplier API not configured' },
        { status: 400 }
      );
    }

    const response = await axios.get(settings.supplierApiUrl, {
      headers: {
        Authorization: `Bearer ${settings.supplierApiKey}`,
      },
    });

    const supplierProducts = response.data.products || response.data;

    if (!Array.isArray(supplierProducts)) {
      return NextResponse.json(
        { success: false, message: 'Invalid supplier API response' },
        { status: 400 }
      );
    }

    const markup = settings.autoPricingEnabled ? settings.autoPricingMarkup : 0;
    let imported = 0;
    let updated = 0;

    for (const supplierProduct of supplierProducts) {
      const originalPrice = parseFloat(supplierProduct.price || 0);
      const sellingPrice = originalPrice + (originalPrice * markup) / 100;

      const productData = {
        name: supplierProduct.name || supplierProduct.title,
        description: supplierProduct.description || '',
        image: supplierProduct.image || supplierProduct.images?.[0] || '',
        images: supplierProduct.images || [supplierProduct.image],
        originalPrice,
        sellingPrice,
        category: supplierProduct.category || 'Uncategorized',
        stock: supplierProduct.stock || 0,
        supplierProductId: supplierProduct.id || supplierProduct._id,
        supplierUrl: supplierProduct.url || '',
        rating: supplierProduct.rating || 0,
        reviews: supplierProduct.reviews || 0,
        active: true,
      };

      const existingProduct = await Product.findOne({
        supplierProductId: productData.supplierProductId,
      });

      if (existingProduct) {
        await Product.findByIdAndUpdate(existingProduct._id, productData);
        updated++;
      } else {
        await Product.create(productData);
        imported++;
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: `Import completed: ${imported} new products, ${updated} updated`,
        imported,
        updated,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Import products error:', error);
    return NextResponse.json(
      { success: false, message: 'Import failed', error: error.message },
      { status: 500 }
    );
  }
});
