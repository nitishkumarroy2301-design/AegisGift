import React, { useState, useEffect } from 'react';
import { X, Sparkles, Edit3, Image as ImageIcon, Gift, Check, RefreshCw, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface PersonalizationStudioProps {
  product: Product;
  onClose: () => void;
}

export const PersonalizationStudio: React.FC<PersonalizationStudioProps> = ({ product, onClose }) => {
  const { addToCart, formatPrice } = useApp();

  const [engravingText, setEngravingText] = useState('Aarav & Ananya');
  const [fontStyle, setFontStyle] = useState('Script Elegance');
  const [photoUrl, setPhotoUrl] = useState<string | null>(
    product.additionalImages[0] || product.image
  );
  const [giftBoxColor, setGiftBoxColor] = useState('Emerald Velvet');
  const [ribbonColor, setRibbonColor] = useState('Gold Satin');
  const [giftMessage, setGiftMessage] = useState('Wishing you a lifetime of laughter, love, and sweet memories together!');
  const [recipientName, setRecipientName] = useState('Ananya');
  const [occasion, setOccasion] = useState('Anniversary');

  const [isGeneratingMessage, setIsGeneratingMessage] = useState(false);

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

  const fonts = product.engravingConfig?.fonts || ['Classic Serif', 'Script Elegance', 'Modern Sans', 'Royal Calligraphy'];

  const boxColors = [
    { name: 'Emerald Velvet', colorHex: '#064e3b' },
    { name: 'Royal Burgundy', colorHex: '#831843' },
    { name: 'Midnight Blue', colorHex: '#0f172a' },
    { name: 'Champagne Gold', colorHex: '#d4af37' }
  ];

  const ribbonColors = [
    { name: 'Gold Satin', colorHex: '#eab308' },
    { name: 'Ruby Satin', colorHex: '#dc2626' },
    { name: 'Silver Satin', colorHex: '#94a3b8 font-bold' }
  ];

  // AI Card Generator Call
  const handleGenerateAIMessage = async () => {
    setIsGeneratingMessage(true);
    try {
      const res = await fetch('/api/ai/generate-card-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipient: recipientName,
          occasion: occasion,
          tone: 'Heartfelt & Poetic'
        })
      });
      const data = await res.json();
      if (data.cardMessage) {
        setGiftMessage(data.cardMessage);
      }
    } catch (err) {
      console.error("AI Message generation error:", err);
    } finally {
      setIsGeneratingMessage(false);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhotoUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddToCartCustomized = () => {
    addToCart(product, {
      engravingText,
      fontStyle,
      customPhotoUrl: photoUrl || undefined,
      giftBoxColor,
      ribbonColor,
      giftMessage,
      giftWrapCost: 150
    });
    onClose();
  };

  const getFontFamilyClass = (font: string) => {
    switch (font) {
      case 'Script Elegance': return 'font-serif italic';
      case 'Classic Serif': return 'font-serif';
      case 'Royal Calligraphy': return 'font-serif tracking-widest uppercase';
      default: return 'font-sans font-bold';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8">
        
        {/* Header Bar */}
        <div className="px-6 py-4 bg-slate-950 text-white flex items-center justify-between border-b border-amber-500/30">
          <div className="flex items-center gap-2">
            <Edit3 className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="font-bold text-base font-serif text-white">
                Aegis Personalization Studio
              </h2>
              <p className="text-xs text-amber-300">
                Live Engraving & Custom Gift Box Preview
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Studio Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          
          {/* Left: Live Visual Preview Canvas */}
          <div className="flex flex-col items-center justify-between bg-slate-900 rounded-2xl p-6 border border-slate-800 relative min-h-[380px]">
            <div className="w-full flex items-center justify-between text-xs text-amber-400 font-medium">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Live Laser Render
              </span>
              <span>Box: {giftBoxColor}</span>
            </div>

            {/* Product Image + Engraved Overlay */}
            <div className="relative w-64 h-64 my-4 rounded-xl overflow-hidden shadow-2xl border-4 border-amber-500/20">
              <img
                src={photoUrl || product.image}
                alt="Personalized product render"
                className="w-full h-full object-cover"
              />

              {/* Engraving Text Overlay */}
              {engravingText && (
                <div className="absolute inset-x-2 bottom-4 bg-slate-950/85 backdrop-blur-md px-3 py-2 rounded-lg border border-amber-500/40 text-center text-amber-300 shadow-xl animate-in zoom-in-95">
                  <p className={`text-sm ${getFontFamilyClass(fontStyle)} tracking-wide drop-shadow-md`}>
                    "{engravingText}"
                  </p>
                  <span className="text-[9px] uppercase tracking-widest text-slate-400 block mt-0.5">
                    Laser Engraved • {fontStyle}
                  </span>
                </div>
              )}
            </div>

            {/* Packaging Details Badge */}
            <div className="w-full bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-amber-400" />
                <span>Velvet Box & Satin Ribbon</span>
              </div>
              <span className="font-bold text-amber-400">+₹150</span>
            </div>
          </div>

          {/* Right: Customization Controls */}
          <div className="space-y-5 overflow-y-auto max-h-[500px] pr-2">
            
            {/* 1. Engraving Text Input */}
            {product.engravingConfig?.allowText !== false && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex justify-between">
                  <span>Custom Engraving Text</span>
                  <span className="text-slate-400 font-normal">Max {product.engravingConfig?.maxChars || 30} Chars</span>
                </label>
                <input
                  type="text"
                  maxLength={product.engravingConfig?.maxChars || 30}
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  placeholder="e.g. Aarav & Ananya / 25.08.2026"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>
            )}

            {/* 2. Font Style Picker */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Select Font Typography
              </label>
              <div className="grid grid-cols-2 gap-2">
                {fonts.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFontStyle(f)}
                    className={`px-3 py-2 rounded-xl text-xs text-left border transition ${
                      fontStyle === f
                        ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className={getFontFamilyClass(f)}>{f}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Custom Photo Upload */}
            {product.engravingConfig?.allowPhoto && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-amber-500" />
                  <span>Upload Photo for Crystal/Frame</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-amber-500 file:text-slate-950 hover:file:bg-amber-600 cursor-pointer"
                />
              </div>
            )}

            {/* 4. Luxury Box & Ribbon Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Velvet Presentation Box
              </label>
              <div className="flex items-center gap-3">
                {boxColors.map((box) => (
                  <button
                    key={box.name}
                    onClick={() => setGiftBoxColor(box.name)}
                    className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition ${
                      giftBoxColor === box.name ? 'border-amber-500 scale-110' : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: box.colorHex }}
                    title={box.name}
                  >
                    {giftBoxColor === box.name && <Check className="w-4 h-4 text-white" />}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Handwritten Greeting Card & AI Generator */}
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Handwritten Card Note
                </label>
                <button
                  onClick={handleGenerateAIMessage}
                  disabled={isGeneratingMessage}
                  className="flex items-center gap-1 text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isGeneratingMessage ? 'animate-spin' : ''}`} />
                  <span>AI Generate Note</span>
                </button>
              </div>

              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Recipient Name"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-1/2 px-3 py-1.5 rounded-lg text-xs border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Occasion (e.g. Birthday)"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-1/2 px-3 py-1.5 rounded-lg text-xs border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <textarea
                rows={3}
                value={giftMessage}
                onChange={(e) => setGiftMessage(e.target.value)}
                placeholder="Write your heartfelt message here..."
                className="w-full px-3 py-2 rounded-xl text-xs border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
              />
            </div>

            {/* Add to Cart CTA */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 block">Total Price (incl. Customization)</span>
                <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {formatPrice(product.price + 150)}
                </span>
              </div>

              <button
                onClick={handleAddToCartCustomized}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-bold text-sm py-3 px-6 rounded-2xl shadow-lg transition active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Save & Add to Cart</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
