import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { CategoryBar } from './components/CategoryBar';
import { FlashSaleSection } from './components/FlashSaleSection';
import { ProductCard } from './components/ProductCard';
import { PersonalizationStudio } from './components/PersonalizationStudio';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AIGiftFinder } from './components/AIGiftFinder';
import { AIShoppingAssistant } from './components/AIShoppingAssistant';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTracker } from './components/OrderTracker';
import { UserProfile } from './components/UserProfile';
import { SellerDashboard } from './components/SellerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { CorporateGiftingPortal, LuxurySubscriptionBoxes } from './components/SpecialModules';
import { Product, Order } from './types';
import { Sparkles, Gift, SlidersHorizontal, CheckCircle, Clock, Dices } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const {
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    activeTab,
    setActiveTab,
    selectedProductForEngraving,
    setSelectedProductForEngraving,
    selectedProductForDetail,
    setSelectedProductForDetail,
    searchQuery,
    isCartOpen,
    setIsCartOpen,
    priceRange,
    setPriceRange,
    orders
  } = useApp();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [showAIFinderModal, setShowAIFinderModal] = useState(false);
  const [activeFilterTag, setActiveFilterTag] = useState<string | null>(null);

  React.useEffect(() => {
    if (!showAIFinderModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowAIFinderModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [showAIFinderModal]);

  // Filter products based on Category, Search Query, Price Range, and Filter Tags
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = p.price >= priceRange.min && p.price <= priceRange.max;
    const matchesTag = !activeFilterTag || (p.tags && p.tags.includes(activeFilterTag));

    return matchesCategory && matchesSearch && matchesPrice && matchesTag;
  });

  const filterTags = [
    'Same-Day Express',
    'Personalized',
    'Under ₹500',
    'Under ₹1000',
    'Best Seller',
    'Luxury'
  ];

  const handleTagClick = (tag: string) => {
    if (activeFilterTag === tag) {
      setActiveFilterTag(null);
      if (tag === 'Under ₹500' || tag === 'Under ₹1000') {
        setPriceRange({ min: 0, max: 20000 });
      }
    } else {
      setActiveFilterTag(tag);
      if (tag === 'Under ₹500') setPriceRange({ min: 0, max: 500 });
      else if (tag === 'Under ₹1000') setPriceRange({ min: 0, max: 1000 });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 flex flex-col justify-between overflow-x-hidden max-w-full w-full">
      
      {/* Navigation Header */}
      <Header />

      {/* Main View Router */}
      <main className="flex-1 pb-16">
        
        {/* SHOP / HOME VIEW */}
        {activeTab === 'shop' && (
          <div className="space-y-8">
            
            {/* Hero Carousel */}
            <HeroCarousel onOpenAIFinder={() => setShowAIFinderModal(true)} />

            {/* Category Navigation Bar */}
            <CategoryBar />

            {/* Luxury Flash Sale Section */}
            <FlashSaleSection />

            {/* Quick Filter Tags & Price Controls */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
                  <SlidersHorizontal className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 shrink-0">
                    Quick Filter:
                  </span>
                  {filterTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleTagClick(tag)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                        activeFilterTag === tag
                          ? 'bg-amber-500 text-slate-950 font-bold shadow'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-medium ml-auto">
                  <span>Showing <strong>{filteredProducts.length}</strong> Gifts</span>
                </div>

              </div>
            </div>

            {/* AI Gift Recommendation Banner trigger */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div
                onClick={() => setShowAIFinderModal(true)}
                className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-amber-500/40 shadow-xl cursor-pointer hover:border-amber-400 transition-all flex flex-col md:flex-row items-center justify-between gap-6 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-extrabold shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold font-serif text-white group-hover:text-amber-300 transition-colors">
                      Can't decide the perfect gift? Let Aegis AI decide!
                    </h2>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Answer 3 quick questions about recipient, occasion & budget to get 100% matched luxury gifts with AI card notes.
                    </p>
                  </div>
                </div>

                <button className="bg-amber-500 text-slate-950 font-extrabold text-xs px-6 py-3 rounded-2xl shadow-lg shrink-0 group-hover:scale-105 transition">
                  Launch AI Gift Matcher →
                </button>
              </div>
            </div>

            {/* Product Catalog Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">
                    {selectedCategory === 'All' ? 'Curated Gift Catalog' : selectedCategory}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Handcrafted, quality-checked, and eligible for 2-Hour Express Delivery.
                  </p>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <Gift className="w-12 h-12 text-amber-500 mx-auto opacity-60" />
                  <h3 className="font-bold text-slate-800 dark:text-slate-200 text-base">No gifts matched your filter</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Try adjusting your price filter or search keywords.</p>
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setActiveFilterTag(null);
                      setPriceRange({ min: 0, max: 20000 });
                    }}
                    className="bg-amber-500 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>

            {/* Corporate & Subscriptions Preview Banner */}
            <CorporateGiftingPortal />
            <LuxurySubscriptionBoxes />

          </div>
        )}

        {/* AI FINDER VIEW */}
        {activeTab === 'ai-finder' && (
          <AIGiftFinder />
        )}

        {/* ORDERS VIEW */}
        {activeTab === 'orders' && (
          <OrderTracker />
        )}

        {/* USER PROFILE VIEW */}
        {activeTab === 'profile' && (
          <UserProfile />
        )}

        {/* SELLER DASHBOARD VIEW */}
        {activeTab === 'seller' && (
          <SellerDashboard />
        )}

        {/* ADMIN DASHBOARD VIEW */}
        {activeTab === 'admin' && (
          <AdminDashboard />
        )}

      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-950/95 border-t border-slate-200 dark:border-slate-800 backdrop-blur-xl px-2 py-2 pb-safe shadow-2xl flex items-center justify-around">
        <button
          onClick={() => setActiveTab('shop')}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold px-3 py-1 rounded-xl transition ${
            activeTab === 'shop'
              ? 'text-amber-500 bg-amber-500/10'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Gift className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => { setShowAIFinderModal(true); setActiveTab('ai-finder'); }}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold px-3 py-1 rounded-xl transition ${
            activeTab === 'ai-finder'
              ? 'text-amber-500 bg-amber-500/10'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
          <span>AI Gift</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold px-3 py-1 rounded-xl transition ${
            activeTab === 'orders'
              ? 'text-amber-500 bg-amber-500/10'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Clock className="w-5 h-5" />
          <span>Orders</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold px-3 py-1 rounded-xl transition ${
            activeTab === 'profile'
              ? 'text-amber-500 bg-amber-500/10'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span>Profile</span>
        </button>
      </nav>

      {/* Floating AI Concierge Chatbot */}
      <AIShoppingAssistant />

      {/* Cart Drawer */}
      <CartDrawer onProceedToCheckout={() => setIsCheckoutOpen(true)} />

      {/* Personalization Studio Modal */}
      {selectedProductForEngraving && (
        <PersonalizationStudio
          product={selectedProductForEngraving}
          onClose={() => setSelectedProductForEngraving(null)}
        />
      )}

      {/* Product Detail Modal */}
      {selectedProductForDetail && (
        <ProductDetailModal
          product={selectedProductForDetail}
          onClose={() => setSelectedProductForDetail(null)}
        />
      )}

      {/* AI Gift Finder Modal Overlay */}
      {showAIFinderModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="absolute inset-0" onClick={() => setShowAIFinderModal(false)} />
          <div className="relative z-10 w-full max-w-5xl">
            <AIGiftFinder onClose={() => setShowAIFinderModal(false)} />
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          onClose={() => setIsCheckoutOpen(false)}
          onOrderCompleted={(order) => {
            setIsCheckoutOpen(false);
            setCompletedOrder(order);
            setActiveTab('orders');
          }}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-serif font-bold text-lg">
              <span className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-extrabold text-sm">
                🛡️
              </span>
              <span>AegisGift</span>
            </div>
            <p className="text-slate-400 text-xs">
              Gifts That Create Memories. World-class luxury gifting platform powered by AI.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-3">Popular Categories</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Personalized 3D Crystals</li>
              <li>Royal Chronographs</li>
              <li>Belgian Chocolates</li>
              <li>Gold Roses & Keepsakes</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-3">Customer Care</h4>
            <ul className="space-y-2 text-slate-400">
              <li>2-Hour Express Delivery Guarantee</li>
              <li>Encrypted Stripe & Razorpay Payments</li>
              <li>GST Input Tax Invoice</li>
              <li>100% Refund Policy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-3">Language & Currency</h4>
            <p className="text-slate-400">INR (₹) • English / Hindi / Marathi</p>
            <p className="mt-3 text-[10px] text-slate-500">© 2026 AegisGift Technologies Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
