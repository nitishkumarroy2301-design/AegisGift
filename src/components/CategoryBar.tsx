import React from 'react';
import { 
  Sparkles, 
  Edit3, 
  Zap, 
  Heart, 
  Cake, 
  Crown, 
  Gift, 
  Briefcase, 
  Diamond, 
  Palette, 
  Tag, 
  Coins, 
  Grid 
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useApp } from '../context/AppContext';

export const CategoryBar: React.FC = () => {
  const { activeCategory, setActiveCategory, setIsAIFinderOpen } = useApp();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />;
      case 'Edit3': return <Edit3 className="w-4 h-4 text-blue-500" />;
      case 'Zap': return <Zap className="w-4 h-4 text-emerald-500" />;
      case 'Heart': return <Heart className="w-4 h-4 text-rose-500" />;
      case 'Cake': return <Cake className="w-4 h-4 text-purple-500" />;
      case 'Crown': return <Crown className="w-4 h-4 text-amber-500" />;
      case 'Gift': return <Gift className="w-4 h-4 text-orange-500" />;
      case 'Briefcase': return <Briefcase className="w-4 h-4 text-slate-400" />;
      case 'Diamond': return <Diamond className="w-4 h-4 text-yellow-500" />;
      case 'Palette': return <Palette className="w-4 h-4 text-teal-500" />;
      case 'Tag': return <Tag className="w-4 h-4 text-green-500" />;
      case 'Coins': return <Coins className="w-4 h-4 text-cyan-500" />;
      default: return <Grid className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span>Explore Collections</span>
          <span className="text-xs font-normal text-slate-500 dark:text-slate-400">Curated by Aegis Concierge</span>
        </h2>
        {activeCategory !== 'All' && (
          <button
            onClick={() => setActiveCategory('All')}
            className="text-xs text-amber-600 dark:text-amber-400 font-semibold hover:underline"
          >
            Reset Filter (Show All)
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 overflow-x-auto pb-3 scrollbar-none">
        {/* All Filter */}
        <button
          onClick={() => setActiveCategory('All')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all shadow-sm border ${
            activeCategory === 'All'
              ? 'bg-slate-950 text-amber-400 border-amber-500/40 shadow-amber-500/10 dark:bg-amber-500 dark:text-slate-950'
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500/50'
          }`}
        >
          <Grid className="w-4 h-4" />
          <span>All Gifts</span>
        </button>

        {/* Surprise Me Quick Trigger */}
        <button
          onClick={() => setIsAIFinderOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all border shadow-md bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 border-amber-400 hover:scale-105"
        >
          <Sparkles className="w-4 h-4 text-slate-950 animate-bounce" />
          <span>🎲 Surprise Me!</span>
        </button>

        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.name;
          return (
            <button
              key={cat.id}
              onClick={() => {
                if (cat.name === 'AI Gift Finder') {
                  setIsAIFinderOpen(true);
                } else {
                  setActiveCategory(cat.name);
                }
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all border shadow-sm ${
                isSelected
                  ? 'bg-slate-950 text-amber-400 border-amber-500/50 dark:bg-amber-500 dark:text-slate-950 font-bold scale-105'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-500/40'
              }`}
            >
              {getIcon(cat.iconName)}
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
