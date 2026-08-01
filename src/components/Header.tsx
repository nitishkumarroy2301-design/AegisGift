import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Mic, 
  Camera, 
  ShoppingBag, 
  Heart, 
  User as UserIcon, 
  Sun, 
  Moon, 
  ShieldCheck, 
  Store, 
  Coins, 
  Gift, 
  Building2,
  ChevronDown,
  Bell,
  Check,
  Zap,
  Dices
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header: React.FC = () => {
  const {
    cart,
    wishlistIds,
    user,
    currency,
    setCurrency,
    darkMode,
    toggleDarkMode,
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    setIsCartOpen,
    setIsAuthOpen,
    setIsImageSearchOpen,
    setIsAIFinderOpen,
    setIsCorporateModalOpen,
    setIsRegistryOpen,
    setActiveTab,
    activeTab
  } = useApp();

  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "⚡ Order #AEGIS-8942 Dispatched",
      desc: "Your 24K Gold Rose is out for express delivery with live map tracking.",
      time: "10m ago",
      unread: true
    },
    {
      id: 2,
      title: "🎂 Anniversary Reminder",
      desc: "Partner's anniversary is in 3 days! Order before 6 PM for same-day delivery.",
      time: "2h ago",
      unread: true
    },
    {
      id: 3,
      title: "💎 200 AegisCoins Credited",
      desc: "You earned rewards on your last order. Redeem at checkout!",
      time: "1d ago",
      unread: false
    }
  ]);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const unreadNotificationsCount = notifications.filter(n => n.unread).length;

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  // Simulated Voice Search using Web Speech API
  const handleVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      
      recognition.onstart = () => {
        setIsVoiceListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        setIsVoiceListening(false);
        setActiveTab('shop');
      };

      recognition.onerror = () => {
        setIsVoiceListening(false);
      };

      recognition.onend = () => {
        setIsVoiceListening(false);
      };

      recognition.start();
    } else {
      setIsVoiceListening(true);
      setTimeout(() => {
        setSearchQuery("Gold Chronograph Watch");
        setIsVoiceListening(false);
        setActiveTab('shop');
      }, 1500);
    }
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/90 dark:bg-slate-950/90 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors shadow-sm">
      {/* Top Banner Ticker Bar */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-slate-100 text-xs py-1.5 px-3 sm:px-4 flex items-center justify-between gap-2 border-b border-amber-500/20 overflow-hidden w-full">
        <div className="flex items-center gap-2 sm:gap-3 font-medium min-w-0">
          <span className="flex items-center gap-1.5 text-amber-400 font-semibold truncate">
            <Zap className="w-3.5 h-3.5 animate-pulse text-amber-400 shrink-0" />
            <span className="truncate">
              <span className="hidden sm:inline">Aegis Express: </span>Guaranteed 2-Hour Delivery
            </span>
          </span>
          <span className="hidden md:inline text-slate-700 dark:text-slate-600">|</span>
          <span className="hidden md:inline text-slate-300">
            Use code <strong className="text-amber-300 font-bold tracking-wider">AEGIS10</strong> for 10% Off
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 text-xs shrink-0">
          {/* AegisCoins Balance */}
          <button 
            onClick={() => setActiveTab('profile')}
            className="flex items-center gap-1 text-amber-400 font-semibold bg-amber-500/10 hover:bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30 transition text-[11px] sm:text-xs"
          >
            <Coins className="w-3.5 h-3.5 shrink-0" />
            <span>{user.aegisCoins} <span className="hidden sm:inline">Coins</span></span>
          </button>

          {/* Currency Selector */}
          <div className="flex items-center gap-0.5 sm:gap-1 bg-slate-900 border border-slate-800 px-1.5 sm:px-2 py-0.5 rounded-md text-slate-300">
            <button
              onClick={() => setCurrency('INR')}
              className={`px-1 py-0.2 rounded text-[10px] sm:text-[11px] font-bold ${currency === 'INR' ? 'bg-amber-500 text-slate-950' : 'hover:text-amber-300'}`}
            >
              ₹ INR
            </button>
            <span className="text-slate-600">/</span>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-1 py-0.2 rounded text-[10px] sm:text-[11px] font-bold ${currency === 'USD' ? 'bg-amber-500 text-slate-950' : 'hover:text-amber-300'}`}
            >
              $ USD
            </button>
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-1 rounded-full text-slate-300 hover:text-amber-400 transition shrink-0"
            title="Toggle Light/Dark Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
          </button>
        </div>
      </div>

      {/* Main Header Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => { setActiveTab('shop'); setViewMode('customer'); }}
          className="cursor-pointer flex items-center gap-2.5 group"
        >
          <div className="w-10 h-10 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center font-bold text-xl shadow-xl border border-amber-500/30 group-hover:scale-105 transition-transform">
            🛡️
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white font-serif">
                Aegis<span className="text-amber-500">Gift</span>
              </span>
              <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full border border-amber-500/30 uppercase tracking-widest">
                LUXURY
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 tracking-wider font-medium uppercase">
              Wrapped with Love • Delivered with Trust
            </p>
          </div>
        </div>

        {/* Smart Search Bar with Voice & Image Search */}
        <div className="hidden md:flex flex-1 max-w-xl relative items-center">
          <Search className="w-4 h-4 absolute left-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search luxury watch, 3D crystal, gold rose, or ask AI..."
            className="w-full pl-10 pr-20 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 shadow-inner transition"
          />
          <div className="absolute right-3 flex items-center gap-2">
            {/* Voice Search Button */}
            <button
              onClick={handleVoiceSearch}
              className={`p-1.5 rounded-full transition ${isVoiceListening ? 'text-red-500 animate-pulse bg-red-500/20' : 'text-slate-400 hover:text-amber-500'}`}
              title="Voice Search"
            >
              <Mic className="w-4 h-4" />
            </button>
            {/* Image Search Button */}
            <button
              onClick={() => setIsImageSearchOpen(true)}
              className="p-1.5 rounded-full text-slate-400 hover:text-amber-500 transition"
              title="Search by Gift Image"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Action Controls & Role Switcher */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Role Mode Switcher (Customer / Seller / Admin) */}
          <div className="relative">
            <button
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 transition shadow-sm"
            >
              {viewMode === 'customer' && <ShoppingBag className="w-3.5 h-3.5 text-amber-500" />}
              {viewMode === 'seller' && <Store className="w-3.5 h-3.5 text-emerald-500" />}
              {viewMode === 'admin' && <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />}
              <span className="capitalize">{viewMode}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-in fade-in zoom-in-95">
                <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Switch Portal Role
                </div>
                <button
                  onClick={() => { setViewMode('customer'); setActiveTab('shop'); setShowRoleDropdown(false); }}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 ${viewMode === 'customer' ? 'text-amber-500 font-bold' : 'text-slate-700 dark:text-slate-300'}`}
                >
                  <ShoppingBag className="w-4 h-4 text-amber-500" />
                  <span>🛍️ Customer Storefront</span>
                </button>
                <button
                  onClick={() => { setViewMode('seller'); setActiveTab('seller'); setShowRoleDropdown(false); }}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 ${viewMode === 'seller' ? 'text-emerald-500 font-bold' : 'text-slate-700 dark:text-slate-300'}`}
                >
                  <Store className="w-4 h-4 text-emerald-500" />
                  <span>🏪 Seller Dashboard</span>
                </button>
                <button
                  onClick={() => { setViewMode('admin'); setActiveTab('admin'); setShowRoleDropdown(false); }}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 ${viewMode === 'admin' ? 'text-blue-500 font-bold' : 'text-slate-700 dark:text-slate-300'}`}
                >
                  <ShieldCheck className="w-4 h-4 text-blue-500" />
                  <span>🛡️ Admin Command Center</span>
                </button>
              </div>
            )}
          </div>

          {/* AI Gift Finder Launcher Button */}
          <button
            onClick={() => { setIsAIFinderOpen(true); setActiveTab('ai-finder'); }}
            className="hidden lg:flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-extrabold text-xs px-4 py-2 rounded-full shadow-lg shadow-amber-500/20 hover:scale-105 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Gift Matcher</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1 right-1 bg-amber-500 text-slate-950 font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-3 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2 mb-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-amber-500" />
                    <span>Live Gift Updates</span>
                  </span>
                  {unreadNotificationsCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-[10px] text-amber-500 hover:underline font-semibold"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto no-scrollbar">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-2.5 rounded-xl border text-xs transition ${
                        n.unread
                          ? 'bg-amber-500/10 border-amber-500/30 text-slate-800 dark:text-slate-100 font-medium'
                          : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white mb-0.5">
                        <span>{n.title}</span>
                        <span className="text-[9px] font-normal text-slate-400">{n.time}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={() => { setActiveTab('profile'); }}
            className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
            title="Wishlist"
          >
            <Heart className="w-5 h-5 text-rose-500" />
            {wishlistIds.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow">
                {wishlistIds.length}
              </span>
            )}
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow">
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* User Profile / Auth Button */}
          <button
            onClick={() => {
              if (user.email === 'guest@aegisgift.com') {
                setIsAuthOpen(true);
              } else {
                setActiveTab('profile');
              }
            }}
            className="flex items-center gap-2 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover border-2 border-amber-500 shadow-sm" />
            ) : (
              <UserIcon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            )}
            <span className="hidden xl:inline text-xs font-semibold text-slate-800 dark:text-slate-200 max-w-[100px] truncate">
              {user.name}
            </span>
          </button>
        </div>
      </div>

      {/* Navigation Links Ribbon */}
      <div className="bg-slate-100/80 dark:bg-slate-950/90 border-t border-slate-200 dark:border-slate-800 py-1.5 px-4 overflow-x-auto no-scrollbar w-full max-w-full">
        <div className="max-w-7xl mx-auto flex items-center justify-between min-w-max text-xs font-medium text-slate-600 dark:text-slate-300 gap-4 sm:gap-6">
          <div className="flex items-center gap-6">
            <button
              onClick={() => { setActiveTab('shop'); setViewMode('customer'); }}
              className={`hover:text-amber-500 transition ${activeTab === 'shop' && viewMode === 'customer' ? 'text-amber-500 font-bold border-b-2 border-amber-500 pb-0.5' : ''}`}
            >
              Shop Luxury Catalog
            </button>
            <button
              onClick={() => { setIsAIFinderOpen(true); setActiveTab('ai-finder'); }}
              className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-bold hover:underline"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Recommendation Engine</span>
            </button>
            <button
              onClick={() => { setIsAIFinderOpen(true); setActiveTab('ai-finder'); }}
              className="flex items-center gap-1.5 text-yellow-500 font-bold hover:underline"
            >
              <Dices className="w-3.5 h-3.5 animate-bounce" />
              <span>🎲 Surprise Me!</span>
            </button>
            <button
              onClick={() => { setActiveTab('orders'); }}
              className={`hover:text-amber-500 transition ${activeTab === 'orders' ? 'text-amber-500 font-bold border-b-2 border-amber-500 pb-0.5' : ''}`}
            >
              Order Tracking & History
            </button>
            <button
              onClick={() => { setIsRegistryOpen(true); setActiveTab('registry'); }}
              className="flex items-center gap-1 hover:text-amber-500 transition"
            >
              <Gift className="w-3.5 h-3.5 text-purple-500" />
              <span>Gift Registry</span>
            </button>
            <button
              onClick={() => setIsCorporateModalOpen(true)}
              className="flex items-center gap-1 hover:text-amber-500 transition text-slate-700 dark:text-slate-300"
            >
              <Building2 className="w-3.5 h-3.5 text-blue-500" />
              <span>Corporate Bulk & Hampers</span>
            </button>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <span>✨ 100% Authentic Luxury Guarantee</span>
            <span>🔒 SSL 256-bit Encrypted Checkout</span>
          </div>
        </div>
      </div>
    </header>
  );
};
