import React, { useState, useEffect } from 'react';
import { X, CheckCircle, CreditCard, QrCode, ShieldCheck, Truck, Sparkles, MapPin, Building2, Lock, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { Order, SavedAddress } from '../types';

interface CheckoutModalProps {
  onClose: () => void;
  onOrderCompleted: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ onClose, onOrderCompleted }) => {
  const { user, cart, placeOrder, formatPrice, addSavedAddress } = useApp();

  const [selectedAddress, setSelectedAddress] = useState<SavedAddress>(
    user.savedAddresses[0] || {
      id: 'addr-new',
      type: 'Home',
      name: user.name,
      phone: user.phone,
      street: '402 Residency Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400053'
    }
  );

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

  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'NetBanking' | 'COD'>('UPI');
  const [deliverySlot, setDeliverySlot] = useState('Same-Day 2-Hour Express');
  const [giftNote, setGiftNote] = useState('Happy Anniversary! With all my love.');
  const [needGstInvoice, setNeedGstInvoice] = useState(false);
  const [gstNumber, setGstNumber] = useState('');
  const [companyName, setCompanyName] = useState('');

  // Card details mock
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  const [isPlacing, setIsPlacing] = useState(false);

  const subtotal = cart.reduce((acc, i) => acc + (i.unitPrice * i.quantity) + i.giftWrapCost, 0);
  const tax = Math.round(subtotal * 0.05);
  const deliveryFee = deliverySlot.includes('Same-Day') ? 149 : 0;
  const finalTotal = subtotal + tax + deliveryFee;

  const handlePlaceOrder = () => {
    setIsPlacing(true);

    setTimeout(() => {
      const createdOrder = placeOrder(
        selectedAddress,
        deliverySlot,
        paymentMethod === 'UPI' ? 'UPI (GPay/PhonePe)' : paymentMethod === 'Card' ? 'Credit/Debit Card (Stripe)' : 'Cash on Delivery',
        giftNote,
        needGstInvoice ? gstNumber : undefined
      );

      // Trigger Confetti Celebration
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      setIsPlacing(false);
      onOrderCompleted(createdOrder);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in">
      {/* Backdrop overlay listener */}
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 text-white flex items-center justify-between border-b border-amber-500/30">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="font-bold text-base font-serif text-white">
                Aegis Gift Checkout & Encryption
              </h2>
              <p className="text-xs text-amber-300">
                Guaranteed Express Delivery & Luxury Packaging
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

        {/* Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
          
          {/* Left Column: Delivery Address & Payment Options */}
          <div className="space-y-5">
            
            {/* 1. Address Selection */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>1. Select Delivery Address</span>
              </label>

              <div className="space-y-2">
                {user.savedAddresses.map((addr) => (
                  <div
                    key={addr.id}
                    onClick={() => setSelectedAddress(addr)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition ${
                      selectedAddress.id === addr.id
                        ? 'border-amber-500 bg-amber-500/10 text-slate-900 dark:text-white font-medium'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex justify-between items-center text-xs font-bold mb-1">
                      <span>{addr.name} ({addr.type})</span>
                      {selectedAddress.id === addr.id && <CheckCircle className="w-4 h-4 text-amber-500" />}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">Phone: {addr.phone}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Payment Method Selector */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-amber-500" />
                <span>2. Payment Gateway</span>
              </label>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setPaymentMethod('UPI')}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 transition ${
                    paymentMethod === 'UPI' ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <QrCode className="w-4 h-4 text-emerald-500" />
                  <span>UPI / QR (GPay/PhonePe)</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('Card')}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 transition ${
                    paymentMethod === 'Card' ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-blue-500" />
                  <span>Cards / Stripe</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 transition ${
                    paymentMethod === 'COD' ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Truck className="w-4 h-4 text-purple-500" />
                  <span>Cash on Delivery</span>
                </button>
              </div>

              {/* Payment Details Container */}
              {paymentMethod === 'UPI' && (
                <div className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 text-center space-y-2">
                  <p className="text-xs font-bold text-amber-400">Scan QR Code with Google Pay / PhonePe / PayTM</p>
                  <div className="w-32 h-32 mx-auto bg-white p-2 rounded-xl border-2 border-amber-500 flex items-center justify-center">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=aegisgift@upi&pn=AegisGift" alt="UPI QR" className="w-full h-full" />
                  </div>
                  <span className="text-[10px] text-slate-400 block font-mono">UPI ID: aegisgift@upi</span>
                </div>
              )}

              {paymentMethod === 'Card' && (
                <div className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-amber-400">Stripe Secure Card</span>
                    <span className="text-[10px] text-slate-400">256-Bit SSL</span>
                  </div>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-800 border border-slate-700 text-white font-mono"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="w-1/2 px-3 py-2 rounded-xl text-xs bg-slate-800 border border-slate-700 text-white font-mono"
                    />
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      placeholder="CVC"
                      className="w-1/2 px-3 py-2 rounded-xl text-xs bg-slate-800 border border-slate-700 text-white font-mono"
                    />
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Order Summary & Invoice Settings */}
          <div className="space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Order Summary */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Order Summary ({cart.length} Items)
                </h3>

                <div className="max-h-36 overflow-y-auto space-y-2 pr-1 text-xs">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                      <span className="line-clamp-1">{item.product.title} (x{item.quantity})</span>
                      <span className="font-bold">{formatPrice(item.unitPrice * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-700 text-xs space-y-1.5 font-medium">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Delivery Slot</span>
                    <span className="text-amber-500 font-bold">{deliverySlot}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>GST Tax (5%)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700">
                    <span>Payable Amount</span>
                    <span className="text-amber-500">{formatPrice(finalTotal)}</span>
                  </div>
                </div>
              </div>

              {/* GST Invoice Option */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={needGstInvoice}
                    onChange={(e) => setNeedGstInvoice(e.target.checked)}
                    className="w-4 h-4 accent-amber-500 rounded"
                  />
                  <Building2 className="w-4 h-4 text-blue-500" />
                  <span>Request Tax Invoice (GST Input Credit)</span>
                </label>

                {needGstInvoice && (
                  <div className="space-y-2 pt-1 animate-in fade-in">
                    <input
                      type="text"
                      placeholder="GSTIN Number (e.g. 27AAAAA0000A1Z5)"
                      value={gstNumber}
                      onChange={(e) => setGstNumber(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                    <input
                      type="text"
                      placeholder="Registered Company Name"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Place Order Button */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={handlePlaceOrder}
                disabled={isPlacing}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-extrabold text-sm py-3.5 px-6 rounded-2xl shadow-xl transition active:scale-95"
              >
                <Sparkles className={`w-4 h-4 ${isPlacing ? 'animate-spin' : ''}`} />
                <span>{isPlacing ? 'Securing Order & Crafting Gift...' : `Pay ${formatPrice(finalTotal)} & Place Order`}</span>
              </button>

              <p className="text-[10px] text-center text-slate-400 mt-2">
                🔒 100% Refund Guarantee if not delivered on time.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
