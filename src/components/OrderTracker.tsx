import React from 'react';
import { Truck, CheckCircle2, Clock, MapPin, Phone, ShieldCheck, Repeat, FileText, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OrderTracker: React.FC = () => {
  const { orders, formatPrice, addToCart, setActiveTab } = useApp();

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto my-12 p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
        <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
          <Truck className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white">No Active Orders</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          When you place a gift order, you can track its live engraving, velvet packaging, and express rider route here.
        </p>
        <button
          onClick={() => setActiveTab('shop')}
          className="bg-amber-500 text-slate-950 font-bold text-xs px-6 py-3 rounded-2xl shadow-lg"
        >
          Explore Gift Collection
        </button>
      </div>
    );
  }

  const activeOrder = orders[0];

  const handleRepeatOrder = (order: typeof activeOrder) => {
    order.items.forEach(item => {
      addToCart(item.product, {
        engravingText: item.engravingText,
        fontStyle: item.fontStyle,
        giftBoxColor: item.giftBoxColor,
        quantity: item.quantity
      });
    });
  };

  return (
    <div className="max-w-5xl mx-auto my-8 px-4 sm:px-6 space-y-8">
      {/* Active Order Spotlight */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-2xl relative overflow-hidden">
        
        {/* Order Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Live Order Dispatch Tracking
              </span>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full animate-pulse">
                ● {activeOrder.status}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold font-serif text-white mt-1">
              {activeOrder.orderNumber}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Placed on {activeOrder.date} • Delivered to <strong>{activeOrder.recipientName}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleRepeatOrder(activeOrder)}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition"
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>Repeat Order</span>
            </button>
          </div>
        </div>

        {/* Live Timeline Tracker */}
        <div className="py-8">
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            
            {activeOrder.trackingSteps.map((step, idx) => (
              <div key={idx} className="flex-1 flex md:flex-col items-center gap-3 relative group">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs border-2 shrink-0 z-10 transition-transform ${
                    step.completed
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                      : step.current
                      ? 'bg-slate-900 text-amber-400 border-amber-500 animate-bounce'
                      : 'bg-slate-900 text-slate-600 border-slate-800'
                  }`}
                >
                  {step.completed ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                </div>

                <div className="text-left md:text-center space-y-0.5">
                  <h4 className={`text-xs font-bold ${step.completed || step.current ? 'text-white' : 'text-slate-500'}`}>
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 max-w-xs">
                    {step.description}
                  </p>
                  {step.timestamp && (
                    <span className="text-[10px] text-amber-400 font-mono block">
                      {step.timestamp}
                    </span>
                  )}
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Courier Rider & Simulated Live Map Bar */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Assigned VIP Courier Agent</span>
              <p className="text-xs font-bold text-white">{activeOrder.courierName}</p>
              <p className="text-[11px] text-slate-400">ETA: <strong className="text-white">{activeOrder.estimatedDeliveryTime}</strong></p>
            </div>
          </div>

          <a
            href={`tel:${activeOrder.courierPhone}`}
            className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Agent ({activeOrder.courierPhone})</span>
          </a>
        </div>

      </div>

      {/* All Past Orders History */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">
          Order History ({orders.length})
        </h3>

        <div className="space-y-4">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="p-5 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between text-xs font-semibold pb-3 border-b border-slate-100 dark:border-slate-700">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{ord.orderNumber}</span>
                  <span className="text-slate-400 block text-[11px]">{ord.date}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-full font-bold">
                    {ord.status}
                  </span>
                  <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                    {formatPrice(ord.totalAmount)}
                  </span>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-2">
                {ord.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.product.image} alt="" className="w-12 h-12 object-cover rounded-xl border" />
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{item.product.title}</h4>
                      {item.engravingText && (
                        <p className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold">
                          Engraved: "{item.engravingText}"
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
