import React, { useState, useEffect } from 'react';
import { 
  X, 
  Star, 
  Heart, 
  ShoppingBag, 
  Zap, 
  Truck, 
  ShieldCheck, 
  Edit3, 
  Share2, 
  RotateCw, 
  Play, 
  Check, 
  MapPin 
} from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const {
    formatPrice,
    addToCart,
    wishlistIds,
    toggleWishlist,
    setSelectedProductForEngraving
  } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'photos' | '360' | 'video'>('photos');
  const [degree360, setDegree360] = useState(0);
  const [pincode, setPincode] = useState('400053');
  const [isPincodeChecked, setIsPincodeChecked] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const allImages = [product.image, ...product.additionalImages];
  const isWishlisted = wishlistIds.includes(product.id);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: `Check out this luxury gift on AegisGift: ${product.title}`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Product link copied to clipboard!');
    }
  };

  const handleBuyNow = () => {
    addToCart(product, { selectedVariant });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-5xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
          
          {/* Left Column: Gallery, 360 Spin, Video View */}
          <div className="space-y-4">
            {/* Main Preview Frame */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              {activeTab === 'photos' && (
                <img
                  src={allImages[activeImageIndex]}
                  alt={product.title}
                  className="w-full h-full object-cover transition-all duration-300"
                />
              )}

              {activeTab === '360' && (
                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-white p-6 relative">
                  <div className="w-64 h-64 relative flex items-center justify-center">
                    <img
                      src={allImages[Math.floor((degree360 / 30) % allImages.length)]}
                      alt="360 View"
                      className="w-full h-full object-cover rounded-xl shadow-2xl transition-transform duration-100"
                      style={{ transform: `rotateY(${degree360}deg)` }}
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <RotateCw className="w-4 h-4 text-amber-400 animate-spin" />
                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={degree360}
                      onChange={(e) => setDegree360(Number(e.target.value))}
                      className="w-48 accent-amber-500 cursor-pointer"
                    />
                    <span className="text-xs text-amber-300 font-mono">{degree360}°</span>
                  </div>
                </div>
              )}

              {activeTab === 'video' && (
                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-white p-6">
                  <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mb-4 border border-amber-500/30">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </div>
                  <p className="text-sm font-semibold">HD Product Showcase Video</p>
                  <p className="text-xs text-slate-400 mt-1">Inspected & Verified by Aegis QC Team</p>
                </div>
              )}

              {/* View Switcher Overlay */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-slate-950/70 backdrop-blur-md p-1 rounded-xl border border-slate-700 text-xs text-white">
                <button
                  onClick={() => setActiveTab('photos')}
                  className={`px-2.5 py-1 rounded-lg transition ${activeTab === 'photos' ? 'bg-amber-500 text-slate-950 font-bold' : 'hover:text-amber-300'}`}
                >
                  HD Photos
                </button>
                <button
                  onClick={() => setActiveTab('360')}
                  className={`px-2.5 py-1 rounded-lg flex items-center gap-1 transition ${activeTab === '360' ? 'bg-amber-500 text-slate-950 font-bold' : 'hover:text-amber-300'}`}
                >
                  <RotateCw className="w-3 h-3" /> 360° View
                </button>
                <button
                  onClick={() => setActiveTab('video')}
                  className={`px-2.5 py-1 rounded-lg flex items-center gap-1 transition ${activeTab === 'video' ? 'bg-amber-500 text-slate-950 font-bold' : 'hover:text-amber-300'}`}
                >
                  <Play className="w-3 h-3" /> Video
                </button>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {activeTab === 'photos' && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition ${
                      activeImageIndex === idx ? 'border-amber-500 scale-105' : 'border-slate-200 dark:border-slate-700 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Details, Customization, Pincode, Buy Actions */}
          <div className="space-y-5 flex flex-col justify-between">
            <div>
              {/* Category & Ratings */}
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-slate-400 font-normal">({product.reviewCount} Reviews)</span>
                </div>
              </div>

              <h1 className="text-2xl font-bold font-serif text-slate-900 dark:text-white leading-snug">
                {product.title}
              </h1>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {product.subtitle}
              </p>

              {/* Price & Discount */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {formatPrice(product.price + (selectedVariant?.priceOffset || 0))}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-slate-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  In Stock ({product.stock} units left)
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                {product.description}
              </p>

              {/* Variants Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="mt-4 space-y-2">
                  <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Select Edition / Color Variant
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                          selectedVariant?.id === v.id
                            ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {v.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Pincode Delivery Checker */}
              <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-amber-500" />
                    Delivery Availability & Date
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                    ⚡ Same-Day Express Available
                  </span>
                </div>

                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <MapPin className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>
                  <button
                    onClick={() => setIsPincodeChecked(true)}
                    className="px-3 py-1.5 bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 font-bold text-xs rounded-xl"
                  >
                    Check
                  </button>
                </div>

                {isPincodeChecked && (
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    Deliverable to <strong>{pincode}</strong> by <strong>Today, 4:00 PM</strong> with gift packaging.
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              {product.isPersonalized && (
                <button
                  onClick={() => {
                    onClose();
                    setSelectedProductForEngraving(product);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-slate-950 dark:bg-slate-800 text-amber-400 font-bold text-xs py-3 px-4 rounded-xl border border-amber-500/40 hover:bg-slate-900 transition"
                >
                  <Edit3 className="w-4 h-4 text-amber-400" />
                  <span>Customize Engraving & Handwritten Note</span>
                </button>
              )}

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    addToCart(product, { selectedVariant });
                  }}
                  className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm py-3 px-4 rounded-2xl shadow-lg transition active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white font-bold text-sm py-3 px-4 rounded-2xl shadow transition active:scale-95"
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Buy Now</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 rounded-2xl border transition ${
                    isWishlisted ? 'bg-rose-500 text-white border-rose-500' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

                <button
                  onClick={handleShare}
                  className="p-3 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  title="Share Gift"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
