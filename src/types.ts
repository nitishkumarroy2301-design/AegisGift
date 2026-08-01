export type Role = 'customer' | 'seller' | 'admin';

export type Currency = 'INR' | 'USD';

export interface ProductVariant {
  id: string;
  name: string;
  priceOffset: number;
}

export interface EngravingConfig {
  allowText: boolean;
  maxChars?: number;
  allowPhoto: boolean;
  fonts: string[];
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  price: number; // In INR by default
  originalPrice: number;
  rating: number;
  reviewCount: number;
  image: string;
  additionalImages: string[];
  view360Images?: string[];
  videoUrl?: string;
  description: string;
  features: string[];
  tags: string[]; // e.g. ["Anniversary", "Birthday", "Corporate", "Luxury"]
  isBestSeller?: boolean;
  isSameDay?: boolean;
  isHandmade?: boolean;
  isPersonalized?: boolean;
  under500?: boolean;
  under1000?: boolean;
  engravingConfig?: EngravingConfig;
  variants?: ProductVariant[];
  stock: number;
  sellerId: string;
  sellerName: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedVariant?: ProductVariant;
  engravingText?: string;
  fontStyle?: string;
  customPhotoUrl?: string;
  giftBoxColor?: string;
  ribbonColor?: string;
  giftMessage?: string;
  giftWrapCost: number;
  unitPrice: number;
}

export interface SavedAddress {
  id: string;
  type: 'Home' | 'Office' | 'Friend' | 'Other';
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface GiftReminder {
  id: string;
  recipientName: string;
  relationship: string;
  occasion: string;
  date: string; // YYYY-MM-DD
  note?: string;
}

export interface OrderTrackingStep {
  title: string;
  description: string;
  timestamp?: string;
  completed: boolean;
  current?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'Placed' | 'Engraving' | 'Packed' | 'Out for Delivery' | 'Delivered';
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  deliveryFee: number;
  totalAmount: number;
  currency: Currency;
  shippingAddress: SavedAddress;
  deliverySlot: string; // e.g., 'Same-Day 2-Hour Express', 'Midnight Delivery', 'Standard'
  deliveryDate: string;
  trackingNumber: string;
  estimatedDeliveryTime: string;
  courierName: string;
  courierPhone: string;
  paymentMethod: string; // 'UPI' | 'Card' | 'NetBanking' | 'Wallet' | 'COD'
  trackingSteps: OrderTrackingStep[];
  giftNote?: string;
  gstNumber?: string;
  recipientName: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: Role;
  aegisCoins: number;
  savedAddresses: SavedAddress[];
  reminders: GiftReminder[];
  wishlistIds: string[];
}

export interface AIRecommendationRequest {
  recipient: string;
  relationship: string;
  ageGroup: string;
  gender: string;
  occasion: string;
  budgetMin: number;
  budgetMax: number;
  interests: string[];
  location: string;
  customPrompt?: string;
}

export interface AIRecommendationResult {
  headline: string;
  summary: string;
  matchingProductIds: string[];
  reasoningMap: Record<string, string>; // productId -> why selected
  aiGeneratedMessage: string;
  curatedBundleAdvice?: string;
}

export interface AISurpriseMeRequest {
  relationship: string;
  occasion: string;
  vibe?: string;
  budgetMax?: number;
}

export interface AISurpriseMeResult {
  headline: string;
  surpriseIdeaTitle: string;
  unconventionalReasoning: string;
  surpriseScore: number;
  creativePresentationTip: string;
  matchingProductId: string;
  suggestedTwistOrCustomization: string;
  aiGeneratedMessage: string;
  additionalMatchedProductIds?: string[];
}

export interface Coupon {
  code: string;
  description: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minSpend: number;
}

export interface CustomerReview {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  photoUrl?: string;
}

export interface GiftRegistryItem {
  id: string;
  product: Product;
  desiredQuantity: number;
  purchasedQuantity: number;
}

export interface GiftRegistry {
  id: string;
  title: string;
  ownerName: string;
  occasion: string;
  eventDate: string;
  items: GiftRegistryItem[];
  shareCode: string;
}
