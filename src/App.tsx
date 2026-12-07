/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ActiveTab,
  Currency,
  ProductItem,
  CartItem,
  PlacedOrder,
  OrderState,
  BlogPost,
  SiteSettings,
  ProductReview,
} from './types';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import {
  BrandIntroductionSection,
  WhyCaPheSection,
  CaPheExperienceSection,
  VietnameseStoryTeaser,
  BestsellersSection,
  GiftingDiscoverySection,
  CustomerTrustSection,
  NewsletterSection,
} from './components/HomeSections';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BrewRecipeModal } from './components/BrewRecipeModal';
import { FlavorMatcher } from './components/FlavorMatcher';
import { HeritageStory } from './components/HeritageStory';
import { BlogListingPage } from './components/BlogListingPage';
import { BlogPostPage } from './components/BlogPostPage';
import { BlogSEO } from './components/BlogSEO';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartDrawer } from './components/CartDrawer';
import { OnePageCheckout } from './components/OnePageCheckout';
import { TrackOrderPage } from './components/TrackOrderPage';
import { AdminPortal } from './components/AdminPortal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { CirclePage } from './components/CirclePage';
import { CircleTermsPage } from './components/CircleTermsPage';
import { LegalPagesModal, LegalDocType } from './components/LegalPagesModal';
import { CookieConsent } from './components/CookieConsent';
import { PreOrderModal } from './components/PreOrderModal';
import { WaitlistModal } from './components/WaitlistModal';
import { Footer } from './components/Footer';
import { PartnerPage } from './components/PartnerPage';
import { CoffeeMasterChat } from './components/CoffeeMasterChat';
import { CheckCircle2, X } from 'lucide-react';
import { getAllOrders, saveOrder, updateOrderStatus as updateStoredOrderStatus } from './utils/orderStorage';
import { getBlogPostBySlug } from './data/blogPosts';
import { PRODUCT_ITEMS, fetchLiveProducts, getProductById } from './data/coffeeData';
import { trackPageView, trackAddToCart, trackInitiateCheckout, trackPurchase } from './utils/metaPixel';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('shop');
  const [currency, setCurrency] = useState<Currency>('INR');
  const [products, setProducts] = useState<ProductItem[]>(PRODUCT_ITEMS);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [recipeModalProduct, setRecipeModalProduct] = useState<ProductItem | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | undefined>(undefined);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [legalModal, setLegalModal] = useState<{ isOpen: boolean; doc: LegalDocType }>({
    isOpen: false,
    doc: 'privacy',
  });
  const [preOrderProduct, setPreOrderProduct] = useState<ProductItem | null>(null);
  const [waitlistModalState, setWaitlistModalState] = useState<{
    isOpen: boolean;
    product: ProductItem | null;
  }>({
    isOpen: false,
    product: null,
  });

  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const [trackingOrderId, setTrackingOrderId] = useState<string | undefined>(undefined);
  const [trackingContact, setTrackingContact] = useState<string | undefined>(undefined);
  const [orders, setOrders] = useState<PlacedOrder[]>(() => getAllOrders());
  const [emailAlert, setEmailAlert] = useState<{
    show: boolean;
    orderId: string;
    customerEmail: string;
  } | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<{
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
    paymentStatus?: 'paid' | 'pending' | 'failed';
    paymentId?: string;
    paymentMethod?: string;
    emailSentSuccess?: boolean;
    emailMessage?: string;
  } | null>(null);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalINR = cartItems.reduce((sum, item) => sum + item.unitPriceINR * item.quantity, 0);
  const activeOrdersCount = orders.filter((o) => o.status !== 'Delivered').length;

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) =>
          i.productId === newItem.productId &&
          i.selectedSize === newItem.selectedSize &&
          i.selectedGrind === newItem.selectedGrind
      );

      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].quantity += newItem.quantity;
        return updated;
      }
      return [...prev, newItem];
    });

    trackAddToCart({
      id: newItem.productId || newItem.id,
      name: newItem.name,
      price: newItem.unitPriceINR,
      quantity: newItem.quantity,
      currency: 'INR',
      category: newItem.category,
    });
  };

  const handleQuickAddProduct = (item: ProductItem) => {
    const defaultSizeObj = item.availableSizes[0];
    const defaultSize = defaultSizeObj ? defaultSizeObj.size : 'Box of 20 Sachets';
    const unitPrice = defaultSizeObj
      ? Math.round(item.basePriceINR * defaultSizeObj.priceMultiplier)
      : item.basePriceINR;
    const defaultGrind = item.availableGrinds ? item.availableGrinds[0] : undefined;

    const cartItem: CartItem = {
      id: `${item.id}-${Date.now()}`,
      productId: item.id,
      name: item.name,
      vietnameseName: item.vietnameseName,
      unitPriceINR: unitPrice,
      quantity: 1,
      imageUrl: item.imageUrl,
      selectedSize: defaultSize,
      selectedGrind: defaultGrind,
      category: item.category,
    };
    handleAddToCart(cartItem);
    setIsCartDrawerOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = (details: {
    orderId?: string;
    shippingType: 'standard' | 'express' | 'same-day';
    shippingAddress: string;
    cityPincode: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    giftMessage?: string;
    discountINR: number;
    finalTotalINR: number;
    paymentStatus?: 'paid' | 'pending' | 'Pending (COD)' | 'failed' | string;
    paymentId?: string;
    paymentMethod?: string;
    emailSentSuccess?: boolean;
    emailMessage?: string;
    items?: CartItem[];
  }) => {
    const orderId = details.orderId || `CP-${Math.floor(100000 + Math.random() * 900000)}`;
    const finalItems = details.items && details.items.length > 0 ? details.items : [...cartItems];
    const newPlacedOrder: PlacedOrder = {
      orderId,
      ...details,
      items: finalItems,
      createdAt: (details as any).createdAt || Date.now(),
      timestamp: (details as any).timestamp || new Date().toISOString(),
      status: (details as any).status || 'Order Placed & Processing',
      courierPartner:
        (details as any).courierPartner ||
        (details.shippingType === 'express' ? 'BlueDart Air Express' : 'Delhivery Surface'),
      trackingNumber:
        (details as any).trackingNumber || `BD-EXP-${Math.floor(10000000 + Math.random() * 90000000)}`,
      paymentStatus: details.paymentStatus || 'paid',
      paymentId: details.paymentId,
      paymentMethod: details.paymentMethod || 'Razorpay Online (UPI/Cards)',
      emailSentSuccess: details.emailSentSuccess ?? true,
      emailMessage: details.emailMessage,
    };

    saveOrder(newPlacedOrder);

    trackPurchase({
      orderId,
      total: newPlacedOrder.finalTotalINR,
      currency: 'INR',
      items: finalItems,
    });

    setOrders((prev) => [newPlacedOrder, ...prev.filter((o) => o.orderId !== orderId)]);
    setIsCartDrawerOpen(false);
    setConfirmedOrder({
      ...newPlacedOrder,
      items: finalItems,
    });
    setCartItems([]);

    if (details.emailSentSuccess !== false) {
      setEmailAlert({
        show: true,
        orderId,
        customerEmail: details.customerEmail,
      });
    }
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    trackPageView(tab);

    if (tab === 'checkout' && cartItems.length > 0) {
      trackInitiateCheckout({
        items: cartItems,
        total: cartTotalINR,
        currency: 'INR',
      });
    }

    try {
      if (tab === 'checkout') {
        window.history.pushState({}, '', '/checkout');
      } else if (tab === 'track-order') {
        window.history.pushState({}, '', '/track');
      } else if (tab === 'admin') {
        window.history.pushState({}, '', '/mritunjay-admin-orders');
      } else if (tab === 'blog') {
        setSelectedBlogPost(null);
        window.history.pushState({}, '', '/blog');
      } else if (tab === 'originals') {
        window.history.pushState({}, '', '/originals');
      } else if (tab === 'signatures') {
        window.history.pushState({}, '', '/signatures');
      } else if (tab === 'discovery') {
        window.history.pushState({}, '', '/discovery');
      } else if (tab === 'flavoured') {
        window.history.pushState({}, '', '/flavoured');
      } else if (tab === 'instant') {
        window.history.pushState({}, '', '/instant');
      } else if (tab === 'heritage') {
        window.history.pushState({}, '', '/heritage');
      } else if (tab === 'brew-studio') {
        window.history.pushState({}, '', '/brew-studio');
      } else if (tab === 'flavor-matcher') {
        window.history.pushState({}, '', '/taste-matcher');
      } else if (tab === 'circle') {
        window.history.pushState({}, '', '/circle');
      } else if (tab === 'circle-terms') {
        window.history.pushState({}, '', '/circle-terms');
      } else if (tab === 'partner') {
        window.history.pushState({}, '', '/partner');
      } else if (tab === 'product-detail' && selectedProduct) {
        window.history.pushState({}, '', `/product/${selectedProduct.id}`);
      } else {
        window.history.pushState({}, '', '/');
      }
    } catch {
      // ignore
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectProduct = (product: ProductItem) => {
    setSelectedProduct(product);
    setActiveTab('product-detail');
    try {
      window.history.pushState({}, '', `/product/${product.id}`);
    } catch {
      // ignore
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectBlogPost = (post: BlogPost) => {
    setSelectedBlogPost(post);
    setActiveTab('blog-post');
    try {
      window.history.pushState({}, '', `/blog/${post.slug}`);
    } catch {
      // ignore
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((data) => {
        if (data?.siteSettings) {
          setSiteSettings(data.siteSettings);
        }
        if (Array.isArray(data?.reviews)) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {});

    fetchLiveProducts().then((live) => {
      if (Array.isArray(live) && live.length > 0) {
        setProducts(live);
      }
    });

    const handleSettingsUpdated = (e: any) => {
      if (e?.detail) setSiteSettings(e.detail);
    };
    const handleProductsUpdated = (e: CustomEvent<ProductItem[]>) => {
      if (Array.isArray(e.detail) && e.detail.length > 0) {
        setProducts(e.detail);
      }
    };
    window.addEventListener('caphe_site_settings_updated', handleSettingsUpdated as EventListener);
    window.addEventListener('caphe_products_updated', handleProductsUpdated as EventListener);

    try {
      localStorage.removeItem('caphe_cart');
      localStorage.removeItem('caphe_cart_v1');
      localStorage.removeItem('caphe_cart_items');
      localStorage.removeItem('cart');
      localStorage.removeItem('caphe_shopping_bag');
      sessionStorage.removeItem('caphe_cart');
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener('caphe_site_settings_updated', handleSettingsUpdated as EventListener);
      window.removeEventListener('caphe_products_updated', handleProductsUpdated as EventListener);
    };
  }, []);

  useEffect(() => {
    const handleUrlRoute = () => {
      try {
        const path = window.location.pathname.toLowerCase();
        const search = new URLSearchParams(window.location.search);
        let targetOrderId =
          search.get('orderId') ||
          search.get('order_id') ||
          search.get('orderID') ||
          search.get('order') ||
          search.get('id');
        let targetContact =
          search.get('contact') ||
          search.get('email') ||
          search.get('phone');

        if (
          path === '/admin' ||
          path.startsWith('/admin') ||
          path === '/mritunjay-admin-orders' ||
          path.startsWith('/mritunjay-admin-orders') ||
          path === '/setup' ||
          path.startsWith('/setup') ||
          path === '/login' ||
          path.startsWith('/login')
        ) {
          setActiveTab('admin');
          return;
        }

        if (path === '/circle' || path.startsWith('/circle') || path === '/rewards' || path === '/loyalty') {
          setActiveTab('circle');
          return;
        }
        if (path === '/circle-terms' || path === '/loyalty-terms') {
          setActiveTab('circle-terms');
          return;
        }

        if (path === '/partner' || path.startsWith('/partner') || path === '/suppliers' || path === '/b2b') {
          setActiveTab('partner');
          return;
        }

        if (path === '/privacy' || path === '/privacy-policy') {
          setLegalModal({ isOpen: true, doc: 'privacy' });
          return;
        }
        if (path === '/terms' || path === '/terms-of-service') {
          setLegalModal({ isOpen: true, doc: 'terms' });
          return;
        }
        if (path === '/refunds' || path === '/returns') {
          setLegalModal({ isOpen: true, doc: 'refunds' });
          return;
        }
        if (path === '/shipping' || path === '/delivery') {
          setLegalModal({ isOpen: true, doc: 'shipping' });
          return;
        }
        if (path === '/contact') {
          setLegalModal({ isOpen: true, doc: 'contact' });
          return;
        }
        if (path === '/faq') {
          setLegalModal({ isOpen: true, doc: 'faq' });
          return;
        }
        if (path === '/about' || path === '/story') {
          setActiveTab('heritage');
          return;
        }

        if (path.startsWith('/product/') || path.startsWith('/item/')) {
          const match = path.match(/^\/(?:product|item)\/([^/]+)/i);
          if (match && match[1]) {
            const prodId = decodeURIComponent(match[1]);
            const foundProduct = getProductById(prodId);
            if (foundProduct) {
              setSelectedProduct(foundProduct);
              setActiveTab('product-detail');
              return;
            }
          }
          setSelectedProduct(null);
          setActiveTab('shop');
          return;
        }

        if (path === '/originals' || path.startsWith('/originals')) {
          setActiveTab('originals');
          return;
        }
        if (path === '/instant' || path.startsWith('/instant')) {
          setActiveTab('instant');
          return;
        }
        if (path === '/signatures' || path.startsWith('/signatures')) {
          setActiveTab('signatures');
          return;
        }
        if (
          path === '/flavoured' ||
          path === '/flavored' ||
          path.startsWith('/flavoured') ||
          path.startsWith('/flavored')
        ) {
          setActiveTab('flavoured');
          return;
        }
        if (path === '/discovery' || path.startsWith('/discovery')) {
          setActiveTab('discovery');
          return;
        }
        if (path === '/shop' || path.startsWith('/shop')) {
          setActiveTab('shop');
          return;
        }

        if (
          path === '/taste-matcher' ||
          path === '/flavor-matcher' ||
          path === '/matcher' ||
          path.startsWith('/taste-matcher') ||
          path.startsWith('/flavor-matcher')
        ) {
          setActiveTab('flavor-matcher');
          return;
        }

        if (path === '/heritage' || path === '/origins' || path.startsWith('/heritage') || path.startsWith('/origins')) {
          setActiveTab('heritage');
          return;
        }

        if (path === '/checkout' || path.startsWith('/checkout')) {
          setActiveTab('checkout');
          return;
        }

        if (path === '/blog' || path === '/journal') {
          setSelectedBlogPost(null);
          setActiveTab('blog');
          return;
        }

        if (path.startsWith('/blog/') || path.startsWith('/journal/')) {
          const match = path.match(/^\/(?:blog|journal)\/([^/]+)/i);
          if (match && match[1]) {
            const slug = decodeURIComponent(match[1]);
            const foundPost = getBlogPostBySlug(slug);
            if (foundPost) {
              setSelectedBlogPost(foundPost);
              setActiveTab('blog-post');
              return;
            }
          }
          setSelectedBlogPost(null);
          setActiveTab('blog');
          return;
        }

        if (
          path === '/track-order' ||
          path.startsWith('/track-order') ||
          path === '/track' ||
          path.startsWith('/track') ||
          path === '/order' ||
          path.startsWith('/order')
        ) {
          const match = path.match(/^\/(?:order|track-order|track)\/([^/?#]+)/i);
          if (match && match[1]) {
            targetOrderId = decodeURIComponent(match[1]);
          }
          if (targetOrderId) {
            setTrackingOrderId(targetOrderId);
          }
          if (targetContact) {
            setTrackingContact(targetContact);
          }
          setActiveTab('track-order');
          return;
        }

        const targetProductId = search.get('product') || search.get('item');
        if (targetProductId) {
          const found = getProductById(targetProductId);
          if (found) {
            setSelectedProduct(found);
            setActiveTab('product-detail');
            return;
          }
        }

        if (targetOrderId) {
          setTrackingOrderId(targetOrderId);
          if (targetContact) setTrackingContact(targetContact);
          setActiveTab('track-order');
          return;
        }
      } catch (e) {
        console.error('Error parsing route URL:', e);
      }
    };

    handleUrlRoute();
    window.addEventListener('popstate', handleUrlRoute);
    return () => window.removeEventListener('popstate', handleUrlRoute);
  }, []);

  const handleTrackOrder = (orderId?: string, contact?: string) => {
    if (orderId) setTrackingOrderId(orderId);
    if (contact) setTrackingContact(contact);
    setActiveTab('track-order');
    try {
      if (orderId) {
        window.history.pushState({}, '', `/track-order?orderId=${encodeURIComponent(orderId)}`);
      } else {
        window.history.pushState({}, '', '/track-order');
      }
    } catch {
      // Ignore if pushState fails in preview sandbox
    }
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderState) => {
    updateStoredOrderStatus(orderId, newStatus);
    setOrders((prev) =>
      prev.map((o) => (o.orderId === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const collectionBannerMeta = (() => {
    if (activeTab === 'originals' || activeTab === 'instant') {
      return {
        category: 'originals' as const,
        eyebrow: 'Collection 01',
        title: 'Vietnamese Originals',
        description:
          'Classic Vietnamese 3-in-1 Instant Coffee and Pure Vietnamese Instant Black Coffee formats crafted for everyday clarity.',
      };
    }
    if (activeTab === 'signatures' || activeTab === 'flavoured') {
      return {
        category: 'signatures' as const,
        eyebrow: 'Collection 02',
        title: 'Signature Flavours',
        description:
          'Coconut Coffee, Chocolate Coffee, and crisp Iced Mocha crafted around Vietnamese café flavour traditions.',
      };
    }
    if (activeTab === 'discovery') {
      return {
        category: 'discovery' as const,
        eyebrow: 'Collection 03',
        title: 'Discovery Collection',
        description:
          'Curated tasting boxes featuring assorted Vietnamese flavours for first-time exploration, travel, and gifting.',
      };
    }
    return null;
  })();

  if (activeTab === 'admin') {
    return (
      <div className="min-h-screen bg-[#180e0c] text-[#f5ebe6] w-full flex flex-col font-sans selection:bg-[#c5a880] selection:text-[#140d09]">
        <AdminPortal
          currency={currency}
          onBackToShop={() => handleSelectTab('shop')}
          onOrderUpdated={handleUpdateOrderStatus}
          initialOrders={orders}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbf7] text-[#140d09] w-full max-w-full overflow-x-hidden selection:bg-[#c5a880]/30 selection:text-[#140d09]">
      {/* Dynamic Metadata & Structured Schema */}
      <BlogSEO
        post={selectedBlogPost || undefined}
        isListing={activeTab === 'blog'}
        activeTab={activeTab}
        product={activeTab === 'product-detail' ? selectedProduct : null}
        siteSettings={siteSettings}
      />

      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleSelectTab}
        currency={currency}
        setCurrency={setCurrency}
        cartCount={cartCount}
        cartTotalINR={cartTotalINR}
        onOpenCart={() => setIsCartDrawerOpen(true)}
        onOpenMatcher={() => handleSelectTab('flavor-matcher')}
        onOpenTracker={() => handleTrackOrder()}
        onOpenContact={() => setLegalModal({ isOpen: true, doc: 'contact' })}
        activeOrdersCount={activeOrdersCount}
        siteSettings={siteSettings}
      />

      {/* Order Placed Toast Banner */}
      {emailAlert?.show && (
        <div className="bg-emerald-900 text-white px-4 py-3 border-b border-emerald-950 relative z-30 w-full max-w-full overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-emerald-800 flex items-center justify-center flex-shrink-0 text-emerald-200">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <p className="font-medium text-white flex items-center gap-2">
                  <span>Your order has been placed successfully</span>
                  <span className="bg-emerald-950/80 px-2 py-0.5 text-[10px] font-mono text-emerald-200 tabular-nums">
                    {emailAlert.orderId}
                  </span>
                </p>
                <p className="text-[11px] text-emerald-100">
                  Confirmation email sent to <span className="underline font-mono">{emailAlert.customerEmail}</span>.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <a
                href={`/track-order?orderId=${encodeURIComponent(emailAlert.orderId)}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleTrackOrder(emailAlert.orderId, emailAlert.customerEmail);
                }}
                className="text-[11px] font-medium bg-white text-emerald-950 px-3 py-1.5 hover:bg-emerald-50 transition-colors cursor-pointer"
              >
                Track Your Order
              </a>
              <button
                type="button"
                onClick={() => setEmailAlert(null)}
                className="text-emerald-200 hover:text-white p-1 transition-colors cursor-pointer"
                title="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {/* Exact 10-Section Homepage Architecture */}
        {activeTab === 'shop' && (
          <>
            {/* Section 1: Hero */}
            <HeroBanner
              onSelectTab={handleSelectTab}
              onOpenMatcher={() => handleSelectTab('flavor-matcher')}
            />

            {/* Section 2: Brand Introduction */}
            <BrandIntroductionSection />

            {/* Section 3: Shop by Collection & Full Planned Range */}
            <ProductCatalogSection
              currency={currency}
              onOpenProductModal={handleSelectProduct}
              onOpenRecipeModal={(prod) => setRecipeModalProduct(prod)}
              onOpenPreOrderModal={(prod) => setPreOrderProduct(prod)}
              onAddToCart={(item) => {
                handleAddToCart(item);
                setIsCartDrawerOpen(true);
              }}
              onSelectTab={handleSelectTab}
              siteSettings={siteSettings}
              initialCategory="all"
            />

            {/* Section 4: Why Cà Phê? */}
            <WhyCaPheSection />

            {/* Section 5: The Cà Phê Experience */}
            <CaPheExperienceSection />

            {/* Section 6: Our Vietnamese Story */}
            <VietnameseStoryTeaser onSelectTab={handleSelectTab} />

            {/* Section 7: Bestsellers / Signature Range */}
            <BestsellersSection
              products={products}
              currency={currency}
              siteSettings={siteSettings}
              onOpenProductModal={handleSelectProduct}
              onOpenWaitlist={(prod) => setWaitlistModalState({ isOpen: true, product: prod })}
              onAddToCart={handleQuickAddProduct}
            />

            {/* Section 8: Gifting & Discovery */}
            <GiftingDiscoverySection onSelectTab={handleSelectTab} />

            {/* Section 9: Customer Trust */}
            <CustomerTrustSection
              reviews={reviews}
              onJoinWaitlist={() => setWaitlistModalState({ isOpen: true, product: null })}
            />

            {/* Section 10: Newsletter */}
            <NewsletterSection />
          </>
        )}

        {/* Dedicated Collection Views */}
        {collectionBannerMeta && (
          <>
            <section className="w-full bg-[#140d09] text-[#fcfbf7] py-14 sm:py-16 border-b border-[#c5a880]/25">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#c5a880] block">
                  {collectionBannerMeta.eyebrow}
                </span>
                <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#fcfbf7]">
                  {collectionBannerMeta.title}
                </h1>
                <p className="text-xs sm:text-sm text-[#d7cfc7] font-light max-w-xl mx-auto leading-relaxed">
                  {collectionBannerMeta.description}
                </p>
              </div>
            </section>

            <ProductCatalogSection
              currency={currency}
              onOpenProductModal={handleSelectProduct}
              onOpenRecipeModal={(prod) => setRecipeModalProduct(prod)}
              onOpenPreOrderModal={(prod) => setPreOrderProduct(prod)}
              onAddToCart={(item) => {
                handleAddToCart(item);
                setIsCartDrawerOpen(true);
              }}
              onSelectTab={handleSelectTab}
              siteSettings={siteSettings}
              initialCategory={collectionBannerMeta.category}
            />
          </>
        )}

        {/* Dedicated Product Detail Page */}
        {activeTab === 'product-detail' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            currency={currency}
            onAddToCart={(cartItem) => {
              handleAddToCart(cartItem);
              setIsCartDrawerOpen(true);
            }}
            onBuyNow={(cartItem) => {
              handleAddToCart(cartItem);
              handleSelectTab('checkout');
            }}
            onBackToShop={() => handleSelectTab('shop')}
            onSelectRelatedProduct={handleSelectProduct}
            onOpenBrewStudio={() => handleSelectTab('heritage')}
            onOpenLegalDoc={(doc) => setLegalModal({ isOpen: true, doc })}
            siteSettings={siteSettings}
            reviews={reviews}
          />
        )}

        {/* Taste Matcher Quiz */}
        {activeTab === 'flavor-matcher' && (
          <FlavorMatcher
            currency={currency}
            onOpenProductModal={handleSelectProduct}
            onQuickAddToCart={handleQuickAddProduct}
          />
        )}

        {/* Our Story & Vietnamese Coffee Heritage */}
        {activeTab === 'heritage' && (
          <HeritageStory
            currency={currency}
            onAddToCart={handleAddToCart}
            onOpenProductModal={handleSelectProduct}
          />
        )}

        {/* Journal Listing */}
        {activeTab === 'blog' && (
          <BlogListingPage
            onSelectPost={handleSelectBlogPost}
            onNavigateToShop={() => handleSelectTab('shop')}
          />
        )}

        {/* Individual Blog Post */}
        {activeTab === 'blog-post' && selectedBlogPost && (
          <BlogPostPage
            post={selectedBlogPost}
            onBackToBlog={() => handleSelectTab('blog')}
            onNavigateToShop={() => handleSelectTab('shop')}
            onSelectRelatedPost={handleSelectBlogPost}
          />
        )}

        {/* Express One-Page Checkout */}
        {activeTab === 'checkout' && (
          <OnePageCheckout
            items={cartItems}
            currency={currency}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onBackToShop={() => handleSelectTab('shop')}
            onOrderPlaced={handleCheckout}
            siteSettings={siteSettings}
            onOpenLegalDoc={(doc) => setLegalModal({ isOpen: true, doc })}
          />
        )}

        {/* Cà Phê Circle Loyalty */}
        {activeTab === 'circle' && (
          <CirclePage
            onBackToShop={() => handleSelectTab('shop')}
            onOpenTerms={() => handleSelectTab('circle-terms')}
          />
        )}

        {activeTab === 'circle-terms' && (
          <CircleTermsPage
            onBackToCircle={() => handleSelectTab('circle')}
            onNavigateToShop={() => handleSelectTab('shop')}
          />
        )}

        {/* Read-Only Order Tracking */}
        {activeTab === 'track-order' && (
          <TrackOrderPage
            currency={currency}
            initialOrderId={trackingOrderId}
            initialContact={trackingContact}
            onBackToShop={() => handleSelectTab('shop')}
          />
        )}

        {/* Partner Inquiries */}
        {activeTab === 'partner' && (
          <PartnerPage
            siteSettings={siteSettings}
            onSelectTab={handleSelectTab}
          />
        )}
      </main>

      {/* Slide-out Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
        items={cartItems}
        currency={currency}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
        siteSettings={siteSettings}
        onOpenFullCheckout={() => handleSelectTab('checkout')}
        onOpenWaitlist={() => setWaitlistModalState({ isOpen: true, product: null })}
      />

      {/* Product Detail Quick View Modal */}
      {activeTab !== 'product-detail' && (
        <ProductDetailModal
          item={selectedProduct}
          currency={currency}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onOpenRecipeModal={(prod) => setRecipeModalProduct(prod)}
          onOpenPreOrderModal={(prod) => setPreOrderProduct(prod)}
          siteSettings={siteSettings}
        />
      )}

      {/* Preparation Guide Modal */}
      <BrewRecipeModal
        product={recipeModalProduct}
        isOpen={!!recipeModalProduct}
        onClose={() => setRecipeModalProduct(null)}
        currency={currency}
        onAddToCart={handleAddToCart}
        onOpenBrewStudio={() => {
          setRecipeModalProduct(null);
          handleSelectTab('heritage');
        }}
      />

      {/* Order Confirmation Receipt Modal */}
      <OrderConfirmationModal
        isOpen={!!confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        orderDetails={confirmedOrder}
        currency={currency}
        onTrackOrder={(orderId, contact) => {
          handleTrackOrder(orderId, contact);
        }}
      />

      {/* Footer */}
      <Footer
        onSelectTab={handleSelectTab}
        onOpenTracker={() => handleTrackOrder()}
        siteSettings={siteSettings}
        onOpenLegalDoc={(doc) => setLegalModal({ isOpen: true, doc })}
      />

      {/* Legal Policies Modal */}
      <LegalPagesModal
        isOpen={legalModal.isOpen}
        onClose={() => setLegalModal((prev) => ({ ...prev, isOpen: false }))}
        initialDoc={legalModal.doc}
        siteSettings={siteSettings}
      />

      {/* Pre-Order / Waitlist Modals */}
      <PreOrderModal
        product={preOrderProduct}
        isOpen={!!preOrderProduct}
        onClose={() => setPreOrderProduct(null)}
        onSuccess={() => setPreOrderProduct(null)}
      />

      <WaitlistModal
        isOpen={waitlistModalState.isOpen}
        onClose={() => setWaitlistModalState({ isOpen: false, product: null })}
        product={waitlistModalState.product}
        availableProducts={products.filter((p) => p.isActive !== false)}
      />

      {/* Cookie Consent */}
      <CookieConsent
        metaPixelId={siteSettings?.metaPixelId}
        onOpenPrivacyPolicy={() => setLegalModal({ isOpen: true, doc: 'privacy' })}
      />

      {/* Coffee Concierge Chat */}
      {activeTab !== 'admin' && (
        <CoffeeMasterChat
          currency={currency}
          onSelectProduct={handleSelectProduct}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}
