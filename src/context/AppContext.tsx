import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, UserProfile, Role, Currency, SavedAddress, GiftReminder, Coupon, GiftRegistry } from '../types';
import { INITIAL_PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';

interface AppContextType {
  products: Product[];
  categories: string[];
  selectedCategory: string;
  activeCategory: string;
  cart: CartItem[];
  wishlistIds: string[];
  user: UserProfile;
  orders: Order[];
  currency: Currency;
  darkMode: boolean;
  viewMode: Role;
  searchQuery: string;
  priceRange: { min: number; max: number };
  selectedProductForDetail: Product | null;
  selectedProductForEngraving: Product | null;
  isCartOpen: boolean;
  isAuthOpen: boolean;
  isImageSearchOpen: boolean;
  isAIFinderOpen: boolean;
  isCorporateModalOpen: boolean;
  isRegistryOpen: boolean;
  activeTab: 'shop' | 'ai-finder' | 'orders' | 'profile' | 'seller' | 'admin' | 'registry';
  coupons: Coupon[];
  appliedCoupon: Coupon | null;
  
  // Actions
  setCurrency: (c: Currency) => void;
  toggleDarkMode: () => void;
  setViewMode: (mode: Role) => void;
  setSelectedCategory: (cat: string) => void;
  setActiveCategory: (cat: string) => void;
  setSearchQuery: (q: string) => void;
  setPriceRange: (range: { min: number; max: number }) => void;
  setSelectedProductForDetail: (p: Product | null) => void;
  setSelectedProductForEngraving: (p: Product | null) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsAuthOpen: (open: boolean) => void;
  setIsImageSearchOpen: (open: boolean) => void;
  setIsAIFinderOpen: (open: boolean) => void;
  setIsCorporateModalOpen: (open: boolean) => void;
  setIsRegistryOpen: (open: boolean) => void;
  setActiveTab: (tab: 'shop' | 'ai-finder' | 'orders' | 'profile' | 'seller' | 'admin' | 'registry') => void;
  
  addToCart: (product: Product, customization?: Partial<CartItem>) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  
  placeOrder: (
    shippingAddress: SavedAddress,
    deliverySlot: string,
    paymentMethod: string,
    giftNote?: string,
    gstNumber?: string
  ) => Order;
  
  addSavedAddress: (address: Omit<SavedAddress, 'id'>) => void;
  addReminder: (reminder: Omit<GiftReminder, 'id'>) => void;
  removeReminder: (id: string) => void;
  
  // Seller/Admin actions
  addProduct: (newProd: Omit<Product, 'id'>) => void;
  updateProductStock: (productId: string, newStock: number) => void;
  formatPrice: (priceInINR: number) => string;
  
  // Login simulated
  loginUser: (email: string, name?: string) => void;
  logoutUser: () => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'usr-101',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  phone: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  role: 'customer',
  aegisCoins: 450,
  savedAddresses: [
    {
      id: 'addr-1',
      type: 'Home',
      name: 'Aarav Sharma',
      phone: '+91 98765 43210',
      street: '402, Royal Palms Residency, Horizon Drive',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400053',
      isDefault: true
    },
    {
      id: 'addr-2',
      type: 'Office',
      name: 'Aarav Sharma',
      phone: '+91 98765 43210',
      street: 'Tower B, Tech Park, Bandra Kurla Complex',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400051',
      isDefault: false
    }
  ],
  reminders: [
    {
      id: 'rem-1',
      recipientName: 'Ananya',
      relationship: 'Spouse',
      occasion: 'Wedding Anniversary',
      date: '2026-08-25',
      note: 'Loves personalized gold jewelry & 3D crystal cubes'
    },
    {
      id: 'rem-2',
      recipientName: 'Vikram',
      relationship: 'Brother',
      occasion: 'Birthday',
      date: '2026-09-12',
      note: 'Interested in chronograph watch sets'
    }
  ],
  wishlistIds: ['prod-1', 'prod-5']
};

const INITIAL_COUPONS: Coupon[] = [
  { code: 'AEGIS10', description: '10% off on all luxury gifts', discountType: 'percentage', discountValue: 10, minSpend: 1000 },
  { code: 'GOLDGIFT', description: 'Flat ₹500 off on order above ₹2999', discountType: 'flat', discountValue: 500, minSpend: 2999 },
  { code: 'FIRSTAEGIS', description: 'Flat ₹200 off for new members', discountType: 'flat', discountValue: 200, minSpend: 500 }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-8801',
    orderNumber: 'AEGIS-2026-8801',
    date: '2026-08-01 10:30 AM',
    status: 'Out for Delivery',
    items: [
      {
        id: 'ci-1',
        product: INITIAL_PRODUCTS[1], // Crystal cube
        quantity: 1,
        engravingText: 'Aarav & Ananya Forever',
        fontStyle: 'Script Elegance',
        giftBoxColor: 'Emerald Velvet',
        ribbonColor: 'Gold Satin',
        giftWrapCost: 100,
        unitPrice: 1899
      }
    ],
    subtotal: 1899,
    discount: 200,
    tax: 153,
    deliveryFee: 0,
    totalAmount: 1852,
    currency: 'INR',
    shippingAddress: DEFAULT_USER.savedAddresses[0],
    deliverySlot: 'Same-Day 2-Hour Express',
    deliveryDate: 'Today, 2:00 PM - 4:00 PM',
    trackingNumber: 'TRK-AEGIS-99218',
    estimatedDeliveryTime: 'In 45 Mins',
    courierName: 'Aegis VIP Express Courier (Rajesh K.)',
    courierPhone: '+91 99887 76655',
    paymentMethod: 'UPI (GPay)',
    trackingSteps: [
      { title: 'Order Placed', description: 'Payment verified & order accepted', completed: true, timestamp: '10:30 AM' },
      { title: '3D Laser Engraving', description: 'Subsurface crystal laser precision crafting', completed: true, timestamp: '11:15 AM' },
      { title: 'Luxury Gift Box Packaging', description: 'Packed with emerald velvet & satin ribbon', completed: true, timestamp: '12:00 PM' },
      { title: 'Out for Express Delivery', description: 'Courier agent on route to Mumbai residency', completed: true, current: true, timestamp: '1:10 PM' },
      { title: 'Delivered', description: 'Handed over with delight', completed: false }
    ],
    giftNote: 'Happy Anniversary my love! Forever & Always.',
    recipientName: 'Ananya Sharma'
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(DEFAULT_USER.wishlistIds);
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [currency, setCurrency] = useState<Currency>('INR');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<Role>('customer');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({ min: 0, max: 20000 });

  const categories = ['All', ...CATEGORIES.map(c => c.name)];
  const selectedCategory = activeCategory;
  const setSelectedCategory = setActiveCategory;
  
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);
  const [selectedProductForEngraving, setSelectedProductForEngraving] = useState<Product | null>(null);
  
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isImageSearchOpen, setIsImageSearchOpen] = useState<boolean>(false);
  const [isAIFinderOpen, setIsAIFinderOpen] = useState<boolean>(false);
  const [isCorporateModalOpen, setIsCorporateModalOpen] = useState<boolean>(false);
  const [isRegistryOpen, setIsRegistryOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'shop' | 'ai-finder' | 'orders' | 'profile' | 'seller' | 'admin' | 'registry'>('shop');
  
  const [coupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Sync dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const formatPrice = (priceInINR: number): string => {
    if (currency === 'USD') {
      const usd = priceInINR / 85;
      return `$${usd.toFixed(2)}`;
    }
    return `₹${priceInINR.toLocaleString('en-IN')}`;
  };

  const addToCart = (product: Product, customization?: Partial<CartItem>) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        item => item.product.id === product.id &&
          item.engravingText === customization?.engravingText &&
          item.selectedVariant?.id === customization?.selectedVariant?.id
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += (customization?.quantity || 1);
        return updated;
      }

      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        product,
        quantity: customization?.quantity || 1,
        selectedVariant: customization?.selectedVariant,
        engravingText: customization?.engravingText,
        fontStyle: customization?.fontStyle || 'Classic Serif',
        customPhotoUrl: customization?.customPhotoUrl,
        giftBoxColor: customization?.giftBoxColor || 'Gold Satin',
        ribbonColor: customization?.ribbonColor || 'Midnight Blue',
        giftMessage: customization?.giftMessage,
        giftWrapCost: customization?.giftWrapCost || 0,
        unitPrice: (product.price + (customization?.selectedVariant?.priceOffset || 0))
      };

      return [...prevCart, newItem];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  const updateCartQuantity = (itemId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds(prev => {
      const exists = prev.includes(productId);
      const updated = exists ? prev.filter(id => id !== productId) : [...prev, productId];
      setUser(u => ({ ...u, wishlistIds: updated }));
      return updated;
    });
  };

  const applyCoupon = (code: string) => {
    const found = coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!found) {
      return { success: false, message: 'Invalid coupon code' };
    }
    const cartSubtotal = cart.reduce((acc, i) => acc + (i.unitPrice * i.quantity) + i.giftWrapCost, 0);
    if (cartSubtotal < found.minSpend) {
      return { success: false, message: `Minimum order value for ${found.code} is ${formatPrice(found.minSpend)}` };
    }
    setAppliedCoupon(found);
    return { success: true, message: `Coupon ${found.code} applied successfully!` };
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const placeOrder = (
    shippingAddress: SavedAddress,
    deliverySlot: string,
    paymentMethod: string,
    giftNote?: string,
    gstNumber?: string
  ): Order => {
    const subtotal = cart.reduce((acc, i) => acc + (i.unitPrice * i.quantity) + i.giftWrapCost, 0);
    let discount = 0;
    if (appliedCoupon) {
      discount = appliedCoupon.discountType === 'percentage'
        ? Math.round((subtotal * appliedCoupon.discountValue) / 100)
        : appliedCoupon.discountValue;
    }

    const tax = Math.round((subtotal - discount) * 0.05); // 5% GST
    const deliveryFee = deliverySlot.includes('Same-Day') ? 149 : 0;
    const totalAmount = Math.max(0, subtotal - discount + tax + deliveryFee);

    const newOrderNum = `AEGIS-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: newOrderNum,
      date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      status: 'Placed',
      items: [...cart],
      subtotal,
      discount,
      tax,
      deliveryFee,
      totalAmount,
      currency,
      shippingAddress,
      deliverySlot,
      deliveryDate: deliverySlot.includes('Same-Day') ? 'Today Express' : 'Tomorrow Morning',
      trackingNumber: `TRK-AEGIS-${Math.floor(10000 + Math.random() * 90000)}`,
      estimatedDeliveryTime: 'Today in 2 Hours',
      courierName: 'Aegis Premier Delivery Network',
      courierPhone: '+91 98000 11223',
      paymentMethod,
      trackingSteps: [
        { title: 'Order Placed', description: 'Payment verified & order accepted', completed: true, timestamp: 'Just now' },
        { title: 'Custom Engraving & Quality Check', description: 'Precision crafting in progress', completed: false, current: true },
        { title: 'Luxury Gift Packaging', description: 'Wrapping in gold foil & satin ribbon', completed: false },
        { title: 'Out for Delivery', description: 'Assigned to Aegis VIP rider', completed: false },
        { title: 'Delivered', description: 'Handed over with memory card', completed: false }
      ],
      giftNote,
      gstNumber,
      recipientName: shippingAddress.name
    };

    setOrders(prev => [newOrder, ...prev]);
    // Reward coins earned: 1 coin per ₹100 spent
    const coinsEarned = Math.floor(totalAmount / 100);
    setUser(u => ({ ...u, aegisCoins: u.aegisCoins + coinsEarned }));
    clearCart();
    return newOrder;
  };

  const addSavedAddress = (address: Omit<SavedAddress, 'id'>) => {
    const newAddr: SavedAddress = {
      ...address,
      id: `addr-${Date.now()}`
    };
    setUser(u => ({ ...u, savedAddresses: [...u.savedAddresses, newAddr] }));
  };

  const addReminder = (reminder: Omit<GiftReminder, 'id'>) => {
    const newRem: GiftReminder = {
      ...reminder,
      id: `rem-${Date.now()}`
    };
    setUser(u => ({ ...u, reminders: [...u.reminders, newRem] }));
  };

  const removeReminder = (id: string) => {
    setUser(u => ({ ...u, reminders: u.reminders.filter(r => r.id !== id) }));
  };

  const addProduct = (newProd: Omit<Product, 'id'>) => {
    const created: Product = {
      ...newProd,
      id: `prod-${Date.now()}`
    };
    setProducts(prev => [created, ...prev]);
  };

  const updateProductStock = (productId: string, newStock: number) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, stock: newStock } : p));
  };

  const loginUser = (email: string, name?: string) => {
    setUser(prev => ({
      ...prev,
      email,
      name: name || email.split('@')[0],
    }));
    setIsAuthOpen(false);
  };

  const logoutUser = () => {
    setUser(prev => ({
      ...prev,
      name: 'Guest User',
      email: 'guest@aegisgift.com'
    }));
  };

  return (
    <AppContext.Provider
      value={{
        products,
        categories,
        selectedCategory,
        activeCategory,
        cart,
        wishlistIds,
        user,
        orders,
        currency,
        darkMode,
        viewMode,
        searchQuery,
        priceRange,
        selectedProductForDetail,
        selectedProductForEngraving,
        isCartOpen,
        isAuthOpen,
        isImageSearchOpen,
        isAIFinderOpen,
        isCorporateModalOpen,
        isRegistryOpen,
        activeTab,
        coupons,
        appliedCoupon,
        
        setCurrency,
        toggleDarkMode,
        setViewMode,
        setSelectedCategory,
        setActiveCategory,
        setSearchQuery,
        setPriceRange,
        setSelectedProductForDetail,
        setSelectedProductForEngraving,
        setIsCartOpen,
        setIsAuthOpen,
        setIsImageSearchOpen,
        setIsAIFinderOpen,
        setIsCorporateModalOpen,
        setIsRegistryOpen,
        setActiveTab,
        
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        applyCoupon,
        removeCoupon,
        placeOrder,
        addSavedAddress,
        addReminder,
        removeReminder,
        addProduct,
        updateProductStock,
        formatPrice,
        loginUser,
        logoutUser
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
