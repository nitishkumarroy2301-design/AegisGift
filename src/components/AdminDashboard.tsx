import React, { useState } from 'react';
import { ShieldCheck, Users, Store, DollarSign, Tag, Check, X, AlertTriangle, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { coupons, formatPrice } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<'overview' | 'sellers' | 'coupons'>('overview');

  const sellersList = [
    { id: 's1', name: 'Aegis Atelier & Horology', category: 'Luxury Watches', sales: 657000, status: 'Verified' },
    { id: 's2', name: 'Lumiere Crystal Artistry', category: '3D Laser Crystals', sales: 480000, status: 'Verified' },
    { id: 's3', name: 'Chocolatier Royale', category: 'Belgian Chocolates', sales: 290000, status: 'Verified' },
    { id: 's4', name: 'Botanical Keepsakes', category: 'Preserved Gold Roses', sales: 180000, status: 'Pending Review' }
  ];

  return (
    <div className="max-w-6xl mx-auto my-8 px-4 sm:px-6 space-y-6">
      
      {/* Admin Header */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-blue-500/30 shadow-2xl flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold border border-blue-500/40">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold font-serif text-white">Aegis Platform Command Center</h1>
              <span className="bg-blue-500/20 text-blue-400 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-500/40">
                Super Admin Mode
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Platform Operations, Seller Approvals & Coupon Governance</p>
          </div>
        </div>

        <div className="flex gap-2 text-xs font-bold">
          <button
            onClick={() => setActiveAdminTab('overview')}
            className={`px-4 py-2 rounded-xl transition ${
              activeAdminTab === 'overview' ? 'bg-blue-500 text-slate-950' : 'bg-slate-900 text-slate-300'
            }`}
          >
            Platform KPIs
          </button>

          <button
            onClick={() => setActiveAdminTab('sellers')}
            className={`px-4 py-2 rounded-xl transition ${
              activeAdminTab === 'sellers' ? 'bg-blue-500 text-slate-950' : 'bg-slate-900 text-slate-300'
            }`}
          >
            Sellers ({sellersList.length})
          </button>

          <button
            onClick={() => setActiveAdminTab('coupons')}
            className={`px-4 py-2 rounded-xl transition ${
              activeAdminTab === 'coupons' ? 'bg-blue-500 text-slate-950' : 'bg-slate-900 text-slate-300'
            }`}
          >
            Coupons ({coupons.length})
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      {activeAdminTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
              <span className="text-xs text-slate-500 font-bold uppercase">Platform GMV</span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{formatPrice(1607000)}</p>
              <span className="text-[10px] text-emerald-500 font-bold">↑ +32% MoM</span>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
              <span className="text-xs text-slate-500 font-bold uppercase">Total Deliveries</span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">4,820</p>
              <span className="text-[10px] text-blue-500 font-bold">99.4% Express Rate</span>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
              <span className="text-xs text-slate-500 font-bold uppercase">Active Users</span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">12,450</p>
              <span className="text-[10px] text-amber-500 font-bold">Aegis VIP Members</span>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm space-y-1">
              <span className="text-xs text-slate-500 font-bold uppercase">Pending Returns</span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">2 Requests</p>
              <span className="text-[10px] text-rose-500 font-bold">0.04% Return Rate</span>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              System Health & Quality Control Status
            </h3>
            <p className="text-xs text-slate-300">
              ● All 2-Hour Express Delivery hubs operating smoothly. Laser engraving automated preview nodes active with 100% uptime.
            </p>
          </div>
        </div>
      )}

      {/* Sellers Governance Table */}
      {activeAdminTab === 'sellers' && (
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Marketplace Seller Directory & KYC Verification
          </h3>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold uppercase border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-4">Seller Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Sales Volume</th>
                  <th className="p-4">KYC Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {sellersList.map((s) => (
                  <tr key={s.id} className="text-slate-800 dark:text-slate-200 font-medium">
                    <td className="p-4 font-bold">{s.name}</td>
                    <td className="p-4">{s.category}</td>
                    <td className="p-4 font-bold">{formatPrice(s.sales)}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                        s.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <button className="px-3 py-1 bg-blue-500 text-slate-950 font-bold text-[11px] rounded-lg">
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Coupons Table */}
      {activeAdminTab === 'coupons' && (
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Active Discount Coupons & Campaign Rules
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {coupons.map((c) => (
              <div key={c.code} className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
                <div className="flex justify-between font-extrabold text-amber-600 dark:text-amber-300">
                  <span>{c.code}</span>
                  <span>{c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `₹${c.discountValue} OFF`}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400">{c.description}</p>
                <span className="text-[10px] text-slate-400 block font-mono">Min Spend: {formatPrice(c.minSpend)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
