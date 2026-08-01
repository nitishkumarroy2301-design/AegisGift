import React, { useState } from 'react';
import { Building2, Sparkles, Gift, Send, Calendar, Check, ArrowRight, Share2, Truck, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CorporateGiftingPortal: React.FC = () => {
  const { formatPrice } = useApp();
  const [company, setCompany] = useState('');
  const [employeeCount, setEmployeeCount] = useState(100);
  const [budgetPerHead, setBudgetPerHead] = useState(2500);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const totalEstimate = employeeCount * budgetPerHead;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto my-8 px-4 sm:px-6">
      <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-10 border border-amber-500/30 shadow-2xl space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold border border-amber-500/40">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif text-white">Aegis Corporate & Bulk Executive Gifting</h2>
            <p className="text-xs text-amber-300">Custom Logo Engraving, GST Invoicing & Nationwide Multi-Address Dispatch</p>
          </div>
        </div>

        {isSubmitted ? (
          <div className="p-8 text-center bg-slate-900 rounded-2xl border border-emerald-500/40 space-y-3 animate-in fade-in">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Bulk Proposal Request Received!</h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              An Aegis Corporate Account Executive will contact <strong>{company || 'your team'}</strong> within 2 hours with customized sample boxes.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1">Company / Enterprise Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Global Technologies"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900 text-white text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1">Number of Recipients / Employees</label>
                <input
                  type="number"
                  value={employeeCount}
                  onChange={(e) => setEmployeeCount(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900 text-white text-xs font-bold"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-amber-400 block">Estimated Bulk Budget</span>
                <span className="text-xs text-slate-400">{employeeCount} Recipients × {formatPrice(budgetPerHead)}</span>
              </div>
              <span className="text-xl font-extrabold text-amber-300">{formatPrice(totalEstimate)}</span>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-bold text-xs py-3.5 px-6 rounded-2xl shadow-xl"
            >
              <Send className="w-4 h-4" />
              <span>Request Custom Corporate Proposal & Sample Kit</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const LuxurySubscriptionBoxes: React.FC = () => {
  const { formatPrice } = useApp();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'quarterly' | 'annual'>('quarterly');

  const plans = [
    { id: 'monthly', title: 'Monthly Delight Box', price: 1999, frequency: 'Billed Monthly', items: 'Curated Gourmet Chocolates & Scented Candles' },
    { id: 'quarterly', title: 'Quarterly Luxury Curator', price: 4999, frequency: 'Billed Every 3 Months', items: 'Custom Laser Engraved Crystal & Belgian Truffles' },
    { id: 'annual', title: 'Royal Sovereign VIP Box', price: 14999, frequency: 'Billed Annually', items: 'Gold-Plated Chronograph, Artisanal Perfume & Personalized Leather' }
  ];

  return (
    <div className="max-w-5xl mx-auto my-8 px-4 sm:px-6 space-y-6">
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-500">Aegis Concierge Subscriptions</span>
        <h2 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">Curated Luxury Gift Box Subscriptions</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Never miss an important birthday or anniversary again. Handcrafted luxury boxes delivered directly to your loved ones on auto-schedule.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div
            key={p.id}
            onClick={() => setSelectedPlan(p.id as any)}
            className={`p-6 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
              selectedPlan === p.id
                ? 'border-amber-500 bg-slate-950 text-white shadow-2xl scale-105'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
            }`}
          >
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">{p.frequency}</span>
              <h3 className="font-bold text-lg font-serif">{p.title}</h3>
              <p className="text-2xl font-extrabold text-amber-500">{formatPrice(p.price)}</p>
              <p className="text-xs opacity-80 leading-relaxed">{p.items}</p>
            </div>

            <button className={`mt-6 w-full py-3 rounded-2xl font-bold text-xs transition ${
              selectedPlan === p.id ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
            }`}>
              {selectedPlan === p.id ? 'Plan Selected' : 'Choose Plan'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
