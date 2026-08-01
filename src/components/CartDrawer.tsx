import React, { useState, useEffect } from 'react';
import { X, Trash2, Plus, Minus, Tag, Gift, Truck, ArrowRight, ShieldCheck, Coins } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onProceedToCheckout }) => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    formatPrice,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    user
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [deliverySlot, setDeliverySlot] = useState('Same-Day 2-Hour Express');
  const [useAegisCoins, setUseAegisCoins] = useState(false);

  // Keyboard Escape listener & scroll lock
  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + (item.unitPrice * item.quantity) + item.giftWrapCost, 0);

  let discount = 0;
  if (appliedCoupon) {
    discount = appliedCoupon.discountType === 'percentage'
      ? Math.round((subtotal * appliedCoupon.discountValue) / 100)
      : appliedCoupon.discountValue;
  }

  // AegisCoins discount: 1 coin = ₹1
  const coinsDiscount = useAegisCoins ? Math.min(user.aegisCoins, subtotal - discount) : 0;
  const totalDiscount = discount + coinsDiscount;

  const tax = Math.round((subtotal - totalDiscount) * 0.05); // 5% GST
  const deliveryFee = deliverySlot.includes('Same-Day') ? 149 : 0;
  const finalTotal = Math.max(0, subtotal - totalDiscount + tax + deliveryFee);

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      setCouponMessage({ type: 'success', text: res.message });
      setCouponInput('');
    } else {
      setCouponMessage({ type: 'error', text: res.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in">
      <div 
        onClick={() => setIsCartOpen(false)} 
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          
          {/* Cart Header */}
          <div className="p-5 bg-slate-950 text-white flex items-center justify-between border-b border-amber-500/30">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-amber-400" />
              <h2 className="font-bold text-base font-serif text-white">
                Luxury Shopping Bag ({cart.length})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="p-5 flex-1 overflow-y-auto space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
                  <Gift className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Your Bag is Empty</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                  Discover our AI gift recommendations and handcrafted luxury collections.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 bg-amber-500 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex gap-3 relative group"
                >
                  <img
                    src={item.customPhotoUrl || item.product.image}
                    alt={item.product.title}
                    className="w-20 h-20 object-cover rounded-xl border border-slate-200 dark:border-slate-700 shrink-0"
                  />

                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">
                        {item.product.title}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-rose-500 p-1"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {item.engravingText && (
                      <p className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold bg-amber-500/10 px-2 py-0.5 rounded w-fit">
                        ✨ Engraved: "{item.engravingText}" ({item.fontStyle})
                      </p>
                    )}

                    {item.giftBoxColor && (
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        Box: {item.giftBoxColor}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <span className="font-extrabold text-xs text-slate-900 dark:text-white">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>

                      <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-0.5 text-xs font-bold">
                        <button onClick={() => updateCartQuantity(item.id, -1)} className="hover:text-amber-500">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.id, 1)} className="hover:text-amber-500">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            {cart.length > 0 && (
              <>
                {/* Coupon Code Section */}
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                  <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5 text-amber-500" />
                    <span>Apply Coupon / Gift Voucher</span>
                  </label>

                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/30 p-2 rounded-xl text-xs font-bold text-amber-600 dark:text-amber-400">
                      <span>🎉 Coupon {appliedCoupon.code} Applied</span>
                      <button onClick={removeCoupon} className="text-slate-400 hover:text-rose-500 text-[10px]">
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Try AEGIS10 or GOLDGIFT"
                        className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      />
                      <button
                        onClick={handleApplyCoupon}
                        className="px-3 py-1.5 bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 font-bold text-xs rounded-xl"
                      >
                        Apply
                      </button>
                    </div>
                  )}

                  {couponMessage && (
                    <p className={`text-[10px] font-semibold ${couponMessage.type === 'success' ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {couponMessage.text}
                    </p>
                  )}
                </div>

                {/* AegisCoins Redemption Toggle */}
                {user.aegisCoins > 0 && (
                  <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Coins className="w-4 h-4 text-amber-500" />
                      <div>
                        <span className="font-bold text-slate-900 dark:text-amber-300">Use {user.aegisCoins} AegisCoins</span>
                        <span className="block text-[10px] text-slate-500 dark:text-slate-400">Redeem ₹{user.aegisCoins} instantly</span>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={useAegisCoins}
                      onChange={(e) => setUseAegisCoins(e.target.checked)}
                      className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                    />
                  </div>
                )}

                {/* Delivery Slot Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-amber-500" />
                    <span>Select Delivery Slot</span>
                  </label>
                  <select
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value)}
                    className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium"
                  >
                    <option value="Same-Day 2-Hour Express">⚡ Same-Day 2-Hour Express (+₹149)</option>
                    <option value="Midnight Delivery (11:45 PM - 12:15 AM)">🌙 Midnight Special Delivery (+₹199)</option>
                    <option value="Standard Guaranteed Delivery">📦 Standard Free Delivery</option>
                  </select>
                </div>
              </>
            )}
          </div>

          {/* Checkout Footer Summary */}
          {cart.length > 0 && (
            <div className="p-5 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                {totalDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                    <span>Discount</span>
                    <span>-{formatPrice(totalDiscount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>GST Tax (5%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span>{deliveryFee > 0 ? formatPrice(deliveryFee) : 'FREE'}</span>
                </div>

                <div className="flex justify-between text-sm font-extrabold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-800">
                  <span>Total Amount</span>
                  <span className="text-amber-500">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsCartOpen(false);
                  onProceedToCheckout();
                }}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-bold text-sm py-3.5 px-6 rounded-2xl shadow-xl transition active:scale-95"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                <span>Encrypted Payments via Stripe & Razorpay</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
