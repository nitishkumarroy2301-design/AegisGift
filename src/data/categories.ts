export interface CategoryItem {
  id: string;
  name: string;
  iconName: string;
  tag: string;
  count: number;
  bgGradient: string;
}

export const CATEGORIES: CategoryItem[] = [
  { id: 'cat-1', name: 'AI Gift Finder', iconName: 'Sparkles', tag: 'AI Powered', count: 250, bgGradient: 'from-amber-500/20 to-yellow-600/20' },
  { id: 'cat-2', name: 'Personalized Gifts', iconName: 'Edit3', tag: 'Customized', count: 180, bgGradient: 'from-blue-500/20 to-indigo-600/20' },
  { id: 'cat-3', name: 'Same-Day Delivery', iconName: 'Zap', tag: '2-Hour Express', count: 95, bgGradient: 'from-emerald-500/20 to-teal-600/20' },
  { id: 'cat-4', name: 'Anniversary Gifts', iconName: 'Heart', tag: 'Love & Romance', count: 120, bgGradient: 'from-rose-500/20 to-pink-600/20' },
  { id: 'cat-5', name: 'Birthday Gifts', iconName: 'Cake', tag: 'Celebrations', count: 210, bgGradient: 'from-purple-500/20 to-indigo-600/20' },
  { id: 'cat-6', name: 'Wedding Gifts', iconName: 'Crown', tag: 'Milestone', count: 85, bgGradient: 'from-amber-600/20 to-yellow-500/20' },
  { id: 'cat-7', name: 'Festival Gifts', iconName: 'Gift', tag: 'Diwali & Festives', count: 140, bgGradient: 'from-orange-500/20 to-amber-600/20' },
  { id: 'cat-8', name: 'Corporate Gifts', iconName: 'Briefcase', tag: 'Bulk Orders', count: 110, bgGradient: 'from-slate-600/20 to-slate-800/20' },
  { id: 'cat-9', name: 'Luxury Gifts', iconName: 'Diamond', tag: 'Exclusive', count: 45, bgGradient: 'from-yellow-500/20 to-amber-700/20' },
  { id: 'cat-10', name: 'Handmade Gifts', iconName: 'Palette', tag: 'Artisanal', count: 90, bgGradient: 'from-teal-500/20 to-cyan-600/20' },
  { id: 'cat-11', name: 'Gifts Under ₹500', iconName: 'Tag', tag: 'Pocket Friendly', count: 75, bgGradient: 'from-green-500/20 to-emerald-600/20' },
  { id: 'cat-12', name: 'Gifts Under ₹1000', iconName: 'Coins', tag: 'Value Deals', count: 130, bgGradient: 'from-cyan-500/20 to-blue-600/20' }
];

export const HERO_SLIDES = [
  {
    id: 1,
    title: 'Gifts That Create Eternal Memories',
    subtitle: 'AI-curated luxury timepieces, custom 3D crystal cubes & engraved keepsakes with 2-hour express delivery.',
    ctaText: 'Find Perfect Gift with AI',
    badge: '✨ Powered by Aegis AI',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1200&auto=format&fit=crop',
    action: 'ai-finder'
  },
  {
    id: 2,
    title: 'Handmade & Engraved Luxury Collection',
    subtitle: 'Personalize with names, custom handwritten messages, 24K gold foil wrapping & velvet box packaging.',
    ctaText: 'Explore Personalized Studio',
    badge: '👑 Royal Craftsmanship',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop',
    action: 'personalized'
  },
  {
    id: 3,
    title: 'Corporate Bulk & VIP Custom Hampers',
    subtitle: 'Elevate client relations and employee milestones with GST-invoiced custom leather & brass gift sets.',
    ctaText: 'Corporate Solutions',
    badge: '💼 Enterprise Bulk Discount',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
    action: 'corporate'
  }
];
