import React, { useState, useEffect } from 'react';
import { Zap, Clock, Flame, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const FlashSaleSection: React.FC = () => {
  const { products, formatPrice, addToCart, setSelectedProductForDetail } = useApp();

  // Simulated ticking timer: 3 hours, 42 mins, 15 secs
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 42, seconds: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 4, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter 4 flash sale items
  const flashProducts = products.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 my-10">
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 dark:from-slate-950 dark:via-amber-950/40 dark:to-slate-950 border border-amber-500/30 rounded-[24px] p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        {/* Glow ambient background element */}
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Header Ticker */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-amber-500/20 pb-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-extrabold shadow-lg shadow-amber-500/20 animate-pulse">
              <Zap className="w-6 h-6 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-white">
                  Luxury Flash Sale
                </h2>
                <span className="bg-rose-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider animate-bounce flex items-center gap-1">
                  <Flame className="w-3 h-3 fill-current" />
                  UP TO 45% OFF
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Limited quantity express items. Reserved for Aegis VIP members.
              </p>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-2 bg-slate-950/80 border border-amber-500/40 px-4 py-2.5 rounded-2xl shadow-inner">
            <Clock className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Ends In:</span>
            <div className="flex items-center gap-1 font-mono font-extrabold text-amber-300 text-sm">
              <span className="bg-amber-500/20 border border-amber-500/30 px-2 py-1 rounded-lg">
                {String(timeLeft.hours).padStart(2, '0')}h
              </span>
              <span>:</span>
              <span className="bg-amber-500/20 border border-amber-500/30 px-2 py-1 rounded-lg">
                {String(timeLeft.minutes).padStart(2, '0')}m
              </span>
              <span>:</span>
              <span className="bg-amber-500/20 border border-amber-500/30 px-2 py-1 rounded-lg">
                {String(timeLeft.seconds).padStart(2, '0')}s
              </span>
            </div>
          </div>
        </div>

        {/* Flash Sale Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {flashProducts.map((product, idx) => {
            const percentage = 45 - idx * 8;
            const claimed = 82 - idx * 12;

            return (
              <div
                key={product.id}
                className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-3.5 flex flex-col justify-between transition group shadow-lg"
              >
                <div>
                  <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-slate-950">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 left-2 bg-rose-600 text-white font-black text-[10px] px-2 py-0.5 rounded-md shadow">
                      -{percentage}% OFF
                    </span>
                    <button
                      onClick={() => setSelectedProductForDetail(product)}
                      className="absolute bottom-2 right-2 bg-slate-950/80 hover:bg-slate-950 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg border border-slate-700 backdrop-blur-md"
                    >
                      View
                    </button>
                  </div>

                  <h3 className="font-bold text-xs text-white line-clamp-1 group-hover:text-amber-400 transition">
                    {product.title}
                  </h3>
                  
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-extrabold text-amber-400">
                      {formatPrice(product.price * 0.75)}
                    </span>
                    <span className="text-xs text-slate-500 line-through">
                      {formatPrice(product.price)}
                    </span>
                  </div>

                  {/* Stock Bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1 font-semibold">
                      <span>⚡ Claimed: {claimed}%</span>
                      <span className="text-amber-400">Only {15 - idx * 3} left</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full"
                        style={{ width: `${claimed}%` }}
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-extrabold text-xs py-2 rounded-xl shadow-md transition active:scale-95 flex items-center justify-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Claim Flash Deal</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
