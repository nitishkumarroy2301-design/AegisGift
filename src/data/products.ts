import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'Aegis Royal Gold Chronograph Watch Set',
    subtitle: 'Precision Timepiece with Custom Engraved Wooden Presentation Box',
    category: 'Luxury Gifts',
    price: 4999,
    originalPrice: 7999,
    rating: 4.9,
    reviewCount: 328,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A masterpiece of Swiss precision and handcrafted elegance. Features 18k gold accents, sapphire crystal glass, genuine Italian leather strap, and a teakwood display case customizable with laser engraving.',
    features: [
      '18K Gold Plated Bezel & Sapphire Crystal Glass',
      'Custom Laser Engraving on Caseback & Box Lid',
      'Includes Luxury Velvet Cushion & Gold Certificate',
      'Water resistant up to 50 meters'
    ],
    tags: ['Anniversary', 'Luxury', 'Personalized', 'Best Seller', 'Corporate'],
    isBestSeller: true,
    isSameDay: true,
    isPersonalized: true,
    engravingConfig: {
      allowText: true,
      maxChars: 30,
      allowPhoto: false,
      fonts: ['Classic Serif', 'Script Elegance', 'Modern Sans', 'Royal Calligraphy']
    },
    variants: [
      { id: 'v1', name: 'Rose Gold & Midnight Black', priceOffset: 0 },
      { id: 'v2', name: '24K Yellow Gold & Emerald Dial', priceOffset: 500 }
    ],
    stock: 24,
    sellerId: 'seller-1',
    sellerName: 'Aegis Atelier & Horology'
  },
  {
    id: 'prod-2',
    title: 'Custom Illuminated Crystal Photo Cube',
    subtitle: 'Laser 3D Engraved Crystal with RGB Mood Light Base',
    category: 'Personalized Gifts',
    price: 1899,
    originalPrice: 2800,
    rating: 4.8,
    reviewCount: 512,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Transform your cherished memory into a glowing 3D crystal sculpture. High-definition subsurface laser engraving inside pure K9 optical crystal with remote-controlled RGB light base.',
    features: [
      'Optical K9 Crystal with HD Subsurface Laser Engraving',
      'Multi-color RGB LED Wooden Base with Touch Control',
      'Free Gift Box & Greeting Card included',
      'Instant 3D Photo Render Preview'
    ],
    tags: ['Anniversary', 'Birthday', 'Personalized', 'Same-Day'],
    isBestSeller: true,
    isSameDay: true,
    isPersonalized: true,
    engravingConfig: {
      allowText: true,
      maxChars: 45,
      allowPhoto: true,
      fonts: ['Script Elegance', 'Modern Sans']
    },
    stock: 40,
    sellerId: 'seller-2',
    sellerName: 'Lumiere Crystal Artistry'
  },
  {
    id: 'prod-3',
    title: 'Artisan Gourmet Chocolate & Dried Fruit Hamper',
    subtitle: 'Handmade Belgian Chocolates & Gold Foil Gift Packaging',
    category: 'Festival Gifts',
    price: 999,
    originalPrice: 1499,
    rating: 4.7,
    reviewCount: 189,
    image: 'https://images.unsplash.com/photo-1548848221-0c2e497ed557?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511381939415-e44015466834?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Indulge loved ones with 18 pieces of handcrafted truffles, roasted almond pralines, and gold-dusted cashew crisps presented in a woven keepsake gift basket.',
    features: [
      '100% Eggless Premium Belgian Cocoa Truffles',
      'Includes Saffron Honey & Roasted Pistachios',
      'Delivered in Heat-Sealed Insulated Luxury Box',
      'Same-Day Delivery Available in major cities'
    ],
    tags: ['Festival', 'Birthday', 'Corporate', 'Under 1000', 'Handmade'],
    isSameDay: true,
    isHandmade: true,
    under1000: true,
    stock: 65,
    sellerId: 'seller-3',
    sellerName: 'Chocolatier Royale'
  },
  {
    id: 'prod-4',
    title: 'Personalized Stainless Steel Travel Tumbler Set',
    subtitle: 'Thermal Vacuum Insulated Flask with Engraved Name & Leather Wrap',
    category: 'Corporate Gifts',
    price: 499,
    originalPrice: 899,
    rating: 4.6,
    reviewCount: 420,
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Double-wall insulated 500ml temperature-display flask. Keeps drinks hot for 12 hours and cold for 24 hours. Custom laser monogram on matte black coating.',
    features: [
      'Smart LED Temperature Display Cap',
      'Food-Grade 304 Stainless Steel',
      'Personalized Laser-Etched Name or Company Logo',
      'Eco-Friendly BPF Free'
    ],
    tags: ['Corporate', 'Personalized', 'Under 500', 'Same-Day'],
    isPersonalized: true,
    under500: true,
    under1000: true,
    isSameDay: true,
    engravingConfig: {
      allowText: true,
      maxChars: 20,
      allowPhoto: false,
      fonts: ['Classic Serif', 'Modern Sans']
    },
    stock: 150,
    sellerId: 'seller-1',
    sellerName: 'Aegis Atelier & Horology'
  },
  {
    id: 'prod-5',
    title: 'Handcrafted Forever Gold Rose in Glass Dome',
    subtitle: 'Enchanted Galaxy Rose with Micro Fairy Lights',
    category: 'Anniversary Gifts',
    price: 1299,
    originalPrice: 1999,
    rating: 4.9,
    reviewCount: 670,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1508615039623-a25605d2b022?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A symbol of everlasting affection. Real preserved natural rose dipped in 24k gold foil inside a clear borosilicate glass dome with warm fairy light illumination.',
    features: [
      'Preserved Forever Blossom – Never Fades',
      'Warm LED Micro Lights with Wooden Base',
      'Satin Ribbon Luxury Packaging included',
      'Custom Engraved Plaque on Wooden Base'
    ],
    tags: ['Anniversary', 'Wedding', 'Handmade', 'Best Seller', 'Luxury'],
    isBestSeller: true,
    isHandmade: true,
    isPersonalized: true,
    engravingConfig: {
      allowText: true,
      maxChars: 35,
      allowPhoto: false,
      fonts: ['Script Elegance', 'Royal Calligraphy']
    },
    stock: 32,
    sellerId: 'seller-4',
    sellerName: 'Botanical Keepsakes'
  },
  {
    id: 'prod-6',
    title: 'Handmade Aromatherapy Soy Wax Candle Trio',
    subtitle: 'French Lavender, Sandalwood & Velvet Rose Fragrances',
    category: 'Handmade Gifts',
    price: 450,
    originalPrice: 699,
    rating: 4.8,
    reviewCount: 215,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Poured by hand using 100% natural soy wax, essential oils, and crackling wooden wicks. Delivers 35 hours of soothing, non-toxic luxury fragrance per candle.',
    features: [
      '100% Natural Soy Wax & Essential Oils',
      'Crackling Eco-Friendly Wooden Wick',
      'Reusable Amber Glass Jars with Brass Lids',
      'Ideal for Relaxation, Spa & Room Decor'
    ],
    tags: ['Handmade', 'Under 500', 'Under 1000', 'Birthday'],
    isHandmade: true,
    under500: true,
    under1000: true,
    stock: 80,
    sellerId: 'seller-5',
    sellerName: 'Aura Artisan Studio'
  },
  {
    id: 'prod-7',
    title: 'Executive Monogrammed Leather Wallet & Pen Box',
    subtitle: 'Top-Grain Italian Leather Wallet with Parker Pen & Keychain',
    category: 'Corporate Gifts',
    price: 1499,
    originalPrice: 2200,
    rating: 4.8,
    reviewCount: 390,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'An executive essentials kit crafted for refined professionals. Includes RFID-blocking bi-fold wallet, matching brass keychain, and rollerball pen customized with gold foil hot-stamping.',
    features: [
      'Genuine Italian Top-Grain Leather',
      'RFID Shielding Technology for Cards',
      'Free Gold Foil Monogram Hot Stamping',
      'Delivered in Magnet-Latch Rigid Presentation Box'
    ],
    tags: ['Corporate', 'Personalized', 'Birthday', 'Luxury'],
    isPersonalized: true,
    engravingConfig: {
      allowText: true,
      maxChars: 12,
      allowPhoto: false,
      fonts: ['Classic Serif', 'Modern Sans']
    },
    stock: 50,
    sellerId: 'seller-1',
    sellerName: 'Aegis Atelier & Horology'
  },
  {
    id: 'prod-8',
    title: 'Custom Musical Memory Keychain',
    subtitle: 'Scannable Spotify Code & Acrylic Photo Frame',
    category: 'Gifts Under ₹500',
    price: 349,
    originalPrice: 599,
    rating: 4.9,
    reviewCount: 890,
    image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Scan with your phone camera to instantly play your favorite song on Spotify! Durable shatterproof acrylic key ring customized with your photo and song title.',
    features: [
      'Scannable Spotify Code linked to any song or playlist',
      'High-Definition Double-Sided Photo Print',
      'Lightweight Shatterproof Acrylic',
      'Great budget gift for anniversaries & friends'
    ],
    tags: ['Under 500', 'Personalized', 'Birthday', 'Anniversary'],
    under500: true,
    under1000: true,
    isPersonalized: true,
    engravingConfig: {
      allowText: true,
      maxChars: 30,
      allowPhoto: true,
      fonts: ['Modern Sans']
    },
    stock: 200,
    sellerId: 'seller-2',
    sellerName: 'Lumiere Crystal Artistry'
  },
  {
    id: 'prod-9',
    title: 'Aegis Sapphire Champagne & Crystal Flute Gift Trunk',
    subtitle: 'Limited Edition Wedding & Milestone Celebration Trunk',
    category: 'Luxury Gifts',
    price: 8999,
    originalPrice: 12999,
    rating: 5.0,
    reviewCount: 94,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1569919659476-f0852f6834b7?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'The pinnacle of luxurious celebration. Features hand-blown crystal champagne flutes with 24k gold rims, artisan cheese knives, silver wine stopper, and velvet-lined leather trunk.',
    features: [
      '2x Hand-blown Lead-Free Crystal Flutes with 24K Gold Trim',
      'Monogram Monolith Laser Engraving on Flutes',
      'Customized Brass Plate on Leather Trunk',
      'White Glove Same-Day VIP Delivery Option'
    ],
    tags: ['Luxury', 'Wedding', 'Anniversary', 'Personalized'],
    isBestSeller: false,
    isPersonalized: true,
    engravingConfig: {
      allowText: true,
      maxChars: 25,
      allowPhoto: false,
      fonts: ['Royal Calligraphy', 'Classic Serif']
    },
    stock: 10,
    sellerId: 'seller-1',
    sellerName: 'Aegis Atelier & Horology'
  },
  {
    id: 'prod-10',
    title: 'Personalized Wooden Birthday Music Box',
    subtitle: 'Hand-Carved Vintage Wind-Up Music Box with Name Engraving',
    category: 'Birthday Gifts',
    price: 799,
    originalPrice: 1200,
    rating: 4.8,
    reviewCount: 310,
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Wind the handle to hear the charming acoustic tune of "Happy Birthday" or "You Are My Sunshine". Carved from sustainable solid walnut with delicate floral laser cutouts.',
    features: [
      'Mechanical Wind-Up Brass Movement – No Batteries Needed',
      'Carved Solid Walnut Wood with Laser Name Engraving',
      'Compact & Nostalgic Vintage Design',
      'Includes Velvet Gift Pouch'
    ],
    tags: ['Birthday', 'Personalized', 'Handmade', 'Under 1000'],
    under1000: true,
    isHandmade: true,
    isPersonalized: true,
    engravingConfig: {
      allowText: true,
      maxChars: 20,
      allowPhoto: false,
      fonts: ['Script Elegance', 'Classic Serif']
    },
    stock: 45,
    sellerId: 'seller-5',
    sellerName: 'Aura Artisan Studio'
  }
];
