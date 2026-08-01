import React, { useState } from 'react';
import { Store, Plus, Package, DollarSign, TrendingUp, MessageSquare, Edit3, ShieldCheck, Check } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useApp } from '../context/AppContext';

export const SellerDashboard: React.FC = () => {
  const { products, addProduct, updateProductStock, formatPrice } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);

  // New product form
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('Personalized Gifts');
  const [price, setPrice] = useState(1499);
  const [originalPrice, setOriginalPrice] = useState(2499);
  const [image, setImage] = useState('https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop');
  const [description, setDescription] = useState('Luxury handcrafted gift customizable for special occasions.');
  const [isPersonalized, setIsPersonalized] = useState(true);
  const [stock, setStock] = useState(50);

  const salesData = [
    { month: 'Jan', revenue: 45000, orders: 120 },
    { month: 'Feb', revenue: 68000, orders: 180 },
    { month: 'Mar', revenue: 89000, orders: 240 },
    { month: 'Apr', revenue: 112000, orders: 310 },
    { month: 'May', revenue: 145000, orders: 420 },
    { month: 'Jun', revenue: 198000, orders: 580 }
  ];

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price) return;

    addProduct({
      title,
      subtitle: subtitle || 'Handcrafted Luxury Edition',
      category,
      price: Number(price),
      originalPrice: Number(originalPrice),
      rating: 5.0,
      reviewCount: 1,
      image,
      additionalImages: [image],
      description,
      features: ['100% Quality Inspected', 'Express Packaging Included'],
      tags: [category, 'New Arrival'],
      isPersonalized,
      engravingConfig: isPersonalized ? {
        allowText: true,
        maxChars: 30,
        allowPhoto: false,
        fonts: ['Classic Serif', 'Script Elegance']
      } : undefined,
      stock: Number(stock),
      sellerId: 'seller-1',
      sellerName: 'Aegis Atelier & Horology'
    });

    setShowAddModal(false);
    setTitle('');
  };

  return (
    <div className="max-w-6xl mx-auto my-8 px-4 sm:px-6 space-y-6">
      
      {/* Seller Header */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-emerald-500/30 shadow-2xl flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold border border-emerald-500/40">
            <Store className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold font-serif text-white">Aegis Atelier & Horology</h1>
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/40">
                Verified Artisan Seller
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Seller ID: SEL-AEGIS-991 • Rating: 4.9 ★ (1,240 Reviews)</p>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs px-5 py-3 rounded-2xl shadow-lg transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Gift Listing</span>
        </button>
      </div>

      {/* Analytics KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-bold">
            <span>Total Sales Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{formatPrice(657000)}</p>
          <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +24% vs last month
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-bold">
            <span>Orders Fulfilled</span>
            <Package className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">1,850 Orders</p>
          <span className="text-[10px] text-amber-500 font-bold">100% On-Time Express Dispatch</span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-bold">
            <span>Active Listings</span>
            <Store className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{products.length} Products</p>
          <span className="text-[10px] text-blue-500 font-bold">All Stocked & Engravable</span>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          Sales & Revenue Trend (2026)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="month" stroke="#8884d8" fontSize={12} />
              <YAxis stroke="#8884d8" fontSize={12} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Inventory Stock Manager */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          Product Inventory Stock Manager
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <img src={p.image} alt="" className="w-12 h-12 object-cover rounded-xl border" />
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{p.title}</h4>
                  <span className="text-[11px] text-amber-500 font-bold">{formatPrice(p.price)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Stock:</span>
                <input
                  type="number"
                  value={p.stock}
                  onChange={(e) => updateProductStock(p.id, Number(e.target.value))}
                  className="w-16 p-1 text-xs text-center border rounded-lg bg-slate-50 dark:bg-slate-900 dark:text-white font-bold"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
          <form onSubmit={handleCreateProduct} className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl space-y-3 my-8">
            <h3 className="font-bold text-base text-slate-900 dark:text-white font-serif">Add New Luxury Gift Item</h3>
            
            <input
              type="text"
              placeholder="Product Title (e.g. Royal Emerald Watch)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2.5 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
            />
            <input
              type="text"
              placeholder="Subtitle / Key Highlight"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full p-2.5 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
            />
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Selling Price (INR)"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-1/2 p-2.5 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
              />
              <input
                type="number"
                placeholder="Original MRP (INR)"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(Number(e.target.value))}
                className="w-1/2 p-2.5 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
              />
            </div>
            <input
              type="text"
              placeholder="High-Res Image URL (Unsplash)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full p-2.5 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
            />
            <textarea
              rows={3}
              placeholder="Product description & features..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2.5 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
            />
            
            <div className="flex justify-between items-center pt-2">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={isPersonalized}
                  onChange={(e) => setIsPersonalized(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500 rounded"
                />
                <span>Allow Custom Laser Engraving</span>
              </label>

              <div className="flex gap-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-xs text-slate-500">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl">Publish Product</button>
              </div>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
