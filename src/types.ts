export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AED' | 'SGD' | 'VND';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rate: number; // relative to INR (base 1)
  name: string;
  label: string;
}

export type ProductCategory =
  | 'all'
  | 'originals'
  | 'signatures'
  | 'discovery'
  | 'flavoured-coffee'
  | 'coffee-powder'
  | 'instant-coffee'
  | 'whole-bean'
  | 'brewing-gear';

export type GrindOption =
  | 'Authentic Phin Grind (Coarse)'
  | 'Espresso & Moka Pot (Fine)'
  | 'Pour Over & Drip (Medium)'
  | 'French Press / Cold Brew (Coarse)'
  | 'Whole Beans (Un-ground)';

export type PackageSize =
  | '100g Glass Jar'
  | '250g Valve Pouch'
  | '500g Fresh Pack'
  | '1kg Roastery Bag'
  | 'Box of 20 Sachets'
  | 'Box of 50 Sachets (Value Pack)'
  | 'Single Set'
  | 'Gift Bundle Box';

export interface PrepInstruction {
  mode: string;
  waterSpec: string;
  steps: string[];
  note?: string;
}

export interface ProductFAQ {
  q: string;
  a: string;
}

export interface ProductItem {
  id: string;
  name: string;
  vietnameseName: string;
  tagline: string;
  description: string;
  category:
    | 'flavoured-coffee'
    | 'coffee-powder'
    | 'instant-coffee'
    | 'whole-bean'
    | 'brewing-gear'
    | 'discovery';
  collectionType?: 'originals' | 'signatures' | 'discovery';
  productFormatLabel?: string;
  flavorAccent?: 'espresso' | 'coconut' | 'chocolate' | 'mocha' | 'gold';
  flavorType?:
    | 'Egg Custard'
    | 'Chocolate & Cacao'
    | 'Toasted Coconut'
    | 'Sea Salt Caramel'
    | 'Mekong Durian'
    | 'Spiced Cinnamon'
    | 'Pandan Leaf'
    | 'Lotus Blossom'
    | 'Highland Avocado'
    | 'Traditional Caramel Butter';
  basePriceINR: number;
  imageUrl: string;
  badge?: string;
  roastLevel?: 'Light' | 'Medium' | 'Medium-Dark' | 'Dark' | 'French Butter Roast';
  beanBlend?: string;
  caffeineScore?: number; // 1 to 5
  caffeineNote?: string;
  tastingNotes?: string[];
  originRegion?: string;
  elevation?: string;
  process?: string;
  netQuantity?: string;
  servingsInfo?: string;
  ingredientsNote?: string;
  storageInstructions?: string;
  prepInstructions?: PrepInstruction;
  faqs?: ProductFAQ[];
  availableSizes: {
    size: PackageSize;
    priceMultiplier: number;
    weightGrams?: number;
    sachets?: number;
  }[];
  availableGrinds?: GrindOption[];
  isInstant?: boolean;
  isFlavoured?: boolean;
  shelfLife?: string;
  rating: number;
  reviewsCount: number;
  brewingRecommendation?: string;
  brewRecipe?: BrewRecipe;
  stockQuantity?: number;
  isActive?: boolean;
  isOutOfStock?: boolean;
}

export interface BrewRecipe {
  name: string;
  bestFor: string;
  servingTemp?: string;
  prepTime: string;
  equipment: string[];
  ingredients: { item: string; quantity: string }[];
  waterTemp: string;
  steps: { stepNumber: number; title: string; instruction: string; duration?: string }[];
  baristaTip: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  vietnameseName: string;
  unitPriceINR: number;
  quantity: number;
  imageUrl: string;
  selectedSize: PackageSize;
  selectedGrind?: GrindOption;
  category:
    | 'flavoured-coffee'
    | 'coffee-powder'
    | 'instant-coffee'
    | 'whole-bean'
    | 'brewing-gear'
    | 'discovery';
}

export type ActiveTab =
  | 'shop'
  | 'originals'
  | 'signatures'
  | 'discovery'
  | 'flavoured'
  | 'instant'
  | 'brew-studio'
  | 'flavor-matcher'
  | 'heritage'
  | 'blog'
  | 'blog-post'
  | 'product-detail'
  | 'checkout'
  | 'track-order'
  | 'circle'
  | 'circle-terms'
  | 'admin'
  | 'partner';

export type BlogContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'image'; url: string; alt: string; caption?: string }
  | { type: 'quote'; text: string; author?: string }
  | { type: 'callout'; title?: string; text: string; icon?: string }
  | { type: 'list'; items: string[]; ordered?: boolean };

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishDate: string;
  dateISO: string;
  readTime: string;
  category: 'Brewing Guides' | 'Coffee Knowledge' | 'Heritage & Culture' | string;
  featuredImage: string;
  imageCaption?: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  metaTitle: string;
  metaDescription: string;
  tags: string[];
  content: BlogContentBlock[];
}

export type OrderState =
  | 'Order Placed'
  | 'Confirmed'
  | 'In Transit'
  | 'Delivered'
  | 'Cancelled'
  | 'Order Placed & Roasting'
  | 'Packaged & Sealed';

export interface PlacedOrder {
  orderId: string;
  shippingType: 'standard' | 'express' | 'same-day';
  shippingAddress: string;
  cityPincode: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  giftMessage?: string;
  discountINR: number;
  finalTotalINR: number;
  items: CartItem[];
  createdAt: number;
  timestamp: string;
  paymentStatus: 'paid' | 'pending' | 'Pending (COD)' | 'failed' | string;
  paymentId?: string;
  paymentMethod?: string;
  status: OrderState;
  trackingNumber?: string;
  courierPartner?: string;
  emailSentSuccess?: boolean;
  emailMessage?: string;
}

export interface EmailSubscriber {
  id: string;
  email: string;
  createdAt: string;
  updatedAt?: string;
  source: string;
  discountCode?: string;
  phone?: string;
  interest?: string;
  consent?: boolean;
  consentTimestamp?: string;
}

export interface SiteSettings {
  preOrderMode: boolean;
  dispatchWindow: string;
  legalName?: string;
  fssaiNumber: string;
  gstin: string;
  cin?: string;
  iec?: string;
  udyamNumber?: string;
  whatsappNumber: string;
  announcementBarText: string;
  freeShippingThreshold: number;
  supportEmail: string;
  publicContactEmail?: string;
  metaPixelId: string;
  directCheckoutEnabled?: boolean;
  footerLegalLine?: string;
  showPartnerAddressPublicly?: boolean;
  partnerAddress?: string;
}

export interface PreOrderRecord {
  id: string;
  customerName: string;
  customerContact: string;
  productId: string;
  productName: string;
  quantity: number;
  createdAt: string;
  status: 'pending' | 'contacted' | 'fulfilled' | 'cancelled';
  notes?: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  orderId: string;
  customerEmail: string;
  customerName: string;
  rating: number;
  title?: string;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export type CircleTier = 'Origin' | 'Reserve' | 'Grand Cru';

export interface CircleTransaction {
  id: string;
  type: 'earn' | 'redeem' | 'bonus' | 'reversal';
  beans: number;
  description: string;
  orderId?: string;
  timestamp: string;
}

export interface CircleMember {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  beansBalance: number;
  lifetimeSpendINR: number;
  tier: CircleTier;
  referralCode: string;
  referredBy?: string;
  joinedAt: string;
  history: CircleTransaction[];
}
