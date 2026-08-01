import React, { useState } from 'react';
import { User, MapPin, Bell, Heart, Coins, Plus, Trash2, Shield, Calendar, Edit3, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';

export const UserProfile: React.FC = () => {
  const { user, products, formatPrice, addSavedAddress, addReminder, removeReminder, logoutUser } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'addresses' | 'reminders' | 'wishlist'>('profile');

  // Address Form state
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [addrName, setAddrName] = useState(user.name);
  const [addrPhone, setAddrPhone] = useState(user.phone);
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('Mumbai');
  const [addrPincode, setAddrPincode] = useState('400053');

  // Reminder Form state
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [remRecipient, setRemRecipient] = useState('');
  const [remRelation, setRemRelation] = useState('Spouse');
  const [remOccasion, setRemOccasion] = useState('Birthday');
  const [remDate, setRemDate] = useState('2026-09-01');

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrStreet || !addrPincode) return;
    addSavedAddress({
      type: 'Home',
      name: addrName,
      phone: addrPhone,
      street: addrStreet,
      city: addrCity,
      state: 'Maharashtra',
      pincode: addrPincode
    });
    setShowAddressModal(false);
    setAddrStreet('');
  };

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!remRecipient) return;
    addReminder({
      recipientName: remRecipient,
      relationship: remRelation,
      occasion: remOccasion,
      date: remDate
    });
    setShowReminderModal(false);
    setRemRecipient('');
  };

  const wishlistedProducts = products.filter(p => user.wishlistIds.includes(p.id));

  return (
    <div className="max-w-5xl mx-auto my-8 px-4 sm:px-6 space-y-6">
      
      {/* Profile Header Card */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-2xl flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500 shadow-xl"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold font-serif text-white">{user.name}</h1>
              <span className="bg-amber-500/20 text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded border border-amber-500/40 uppercase">
                Aegis VIP Member
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{user.email} • {user.phone}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-amber-500/10 border border-amber-500/30 px-4 py-2.5 rounded-2xl text-center">
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">Reward Wallet</span>
            <span className="text-lg font-extrabold text-amber-300 flex items-center justify-center gap-1">
              <Coins className="w-4 h-4" /> {user.aegisCoins} AegisCoins
            </span>
          </div>

          <button
            onClick={logoutUser}
            className="p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-rose-400 border border-slate-800 transition"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Sub Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-bold">
        <button
          onClick={() => setActiveSubTab('profile')}
          className={`px-4 py-2 rounded-xl transition ${
            activeSubTab === 'profile'
              ? 'bg-amber-500 text-slate-950 shadow'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Saved Addresses ({user.savedAddresses.length})
        </button>

        <button
          onClick={() => setActiveSubTab('reminders')}
          className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition ${
            activeSubTab === 'reminders'
              ? 'bg-amber-500 text-slate-950 shadow'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Bell className="w-3.5 h-3.5 text-amber-500" />
          <span>Gift Reminders ({user.reminders.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('wishlist')}
          className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition ${
            activeSubTab === 'wishlist'
              ? 'bg-amber-500 text-slate-950 shadow'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Heart className="w-3.5 h-3.5 text-rose-500" />
          <span>Saved Wishlist ({user.wishlistIds.length})</span>
        </button>
      </div>

      {/* SUB TAB 1: Saved Addresses */}
      {activeSubTab === 'profile' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Manage Shipping Addresses
            </h3>
            <button
              onClick={() => setShowAddressModal(true)}
              className="flex items-center gap-1 bg-amber-500 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Address</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {user.savedAddresses.map((addr) => (
              <div
                key={addr.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm space-y-1"
              >
                <div className="flex justify-between items-center text-xs font-bold text-slate-900 dark:text-white">
                  <span>{addr.name} ({addr.type})</span>
                  {addr.isDefault && (
                    <span className="text-[10px] bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded font-bold">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                </p>
                <span className="text-[10px] text-slate-400 font-mono">Phone: {addr.phone}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB TAB 2: Gift Reminders Manager */}
      {activeSubTab === 'reminders' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Birthday & Anniversary Reminders
            </h3>
            <button
              onClick={() => setShowReminderModal(true)}
              className="flex items-center gap-1 bg-amber-500 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Add Reminder</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {user.reminders.map((rem) => (
              <div
                key={rem.id}
                className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 shadow-md flex justify-between items-start"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span className="font-bold text-sm text-white">{rem.recipientName} ({rem.relationship})</span>
                  </div>
                  <p className="text-xs text-amber-300 font-semibold">{rem.occasion} • {rem.date}</p>
                  {rem.note && <p className="text-[11px] text-slate-400">Note: {rem.note}</p>}
                </div>

                <button
                  onClick={() => removeReminder(rem.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB TAB 3: Wishlist Grid */}
      {activeSubTab === 'wishlist' && (
        <div>
          {wishlistedProducts.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              Your wishlist is empty. Heart items while browsing to save them here!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Address Modal */}
      {showAddressModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <form onSubmit={handleAddAddress} className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-2xl space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Add Delivery Address</h3>
            <input
              type="text"
              placeholder="Full Name"
              value={addrName}
              onChange={(e) => setAddrName(e.target.value)}
              className="w-full p-2 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
            />
            <input
              type="text"
              placeholder="Street Address / Flat No."
              value={addrStreet}
              onChange={(e) => setAddrStreet(e.target.value)}
              className="w-full p-2 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="City"
                value={addrCity}
                onChange={(e) => setAddrCity(e.target.value)}
                className="w-1/2 p-2 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Pincode"
                value={addrPincode}
                onChange={(e) => setAddrPincode(e.target.value)}
                className="w-1/2 p-2 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowAddressModal(false)} className="px-3 py-1.5 text-xs text-slate-500">Cancel</button>
              <button type="submit" className="px-4 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl">Save</button>
            </div>
          </form>
        </div>
      )}

      {/* Reminder Modal */}
      {showReminderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <form onSubmit={handleAddReminder} className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-2xl space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Add Birthday / Anniversary Reminder</h3>
            <input
              type="text"
              placeholder="Recipient Name (e.g. Ananya)"
              value={remRecipient}
              onChange={(e) => setRemRecipient(e.target.value)}
              className="w-full p-2 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Relationship (e.g. Wife)"
                value={remRelation}
                onChange={(e) => setRemRelation(e.target.value)}
                className="w-1/2 p-2 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Occasion"
                value={remOccasion}
                onChange={(e) => setRemOccasion(e.target.value)}
                className="w-1/2 p-2 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
              />
            </div>
            <input
              type="date"
              value={remDate}
              onChange={(e) => setRemDate(e.target.value)}
              className="w-full p-2 text-xs rounded-xl border dark:bg-slate-800 dark:text-white"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowReminderModal(false)} className="px-3 py-1.5 text-xs text-slate-500">Cancel</button>
              <button type="submit" className="px-4 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl">Set Reminder</button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
