import React, { useEffect } from 'react';
import { ActiveTab, BlogPost, ProductItem, SiteSettings } from '../types';

interface BlogSEOProps {
  post?: BlogPost;
  isListing?: boolean;
  activeTab?: ActiveTab;
  product?: ProductItem | null;
  siteSettings?: SiteSettings;
}

const DEFAULT_TITLE = 'Cà Phê | From Vietnam With Love — Premium Vietnamese Coffee in India';
const DEFAULT_DESC =
  'Premium Vietnamese coffee, crafted for India’s coffee lovers. Explore Vietnamese Originals, Signature Flavours, and Discovery Packs by Cà Phê.';

function getRouteMeta(activeTab?: ActiveTab, product?: ProductItem | null): { title: string; description: string } {
  if (product) {
    return {
      title: `${product.name} | Cà Phê — From Vietnam With Love`,
      description: product.tagline || product.description || DEFAULT_DESC,
    };
  }
  switch (activeTab) {
    case 'originals':
      return {
        title: 'Vietnamese Originals | Pure Black & 3-in-1 Instant Coffee — Cà Phê',
        description:
          'Discover classic Vietnamese 3-in-1 Instant Coffee and Pure Vietnamese Instant Black Coffee formats crafted for everyday enjoyment in India.',
      };
    case 'signatures':
      return {
        title: 'Signature Flavours | Coconut, Chocolate & Iced Mocha — Cà Phê',
        description:
          'Explore Vietnamese-inspired Signature Flavours including Coconut Coffee, Chocolate Coffee, and Iced Mocha by Cà Phê.',
      };
    case 'discovery':
      return {
        title: 'Discovery Packs & Gifting | Assorted Vietnamese Coffee — Cà Phê',
        description:
          'Explore assorted Vietnamese coffee tasting boxes crafted for first-time tasters, travel, and thoughtful gifting in India.',
      };
    case 'heritage':
      return {
        title: 'Our Vietnamese Story & Craft | Cà Phê — From Vietnam With Love',
        description:
          'Learn how Cà Phê brings Vietnamese coffee heritage, preparation rituals, and distinctive flavour profiles to coffee lovers across India.',
      };
    case 'flavor-matcher':
      return {
        title: 'Coffee Taste Matcher | Find Your Vietnamese Coffee — Cà Phê',
        description:
          'Take a quick 4-question taste quiz to discover the ideal Vietnamese coffee style for your palate.',
      };
    case 'track-order':
      return {
        title: 'Track Your Order | Cà Phê India',
        description:
          'Verify your Order ID and contact details to check real-time courier dispatch status across India.',
      };
    case 'partner':
      return {
        title: 'Partner With Cà Phê | Suppliers, Hotels & Corporate Gifting',
        description:
          'Collaborate with SuleVina International Ventures (OPC) Private Limited for distribution, corporate gifting, or sourcing partnerships.',
      };
    default:
      return { title: DEFAULT_TITLE, description: DEFAULT_DESC };
  }
}

export const BlogSEO: React.FC<BlogSEOProps> = ({ post, isListing, activeTab, product, siteSettings }) => {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://www.caphevietnam.in';
    const canonicalUrl =
      typeof window !== 'undefined' ? window.location.href : 'https://www.caphevietnam.in/';

    const routeMeta = getRouteMeta(activeTab, product);
    const title = post
      ? post.metaTitle || `${post.title} | Cà Phê Journal`
      : isListing
      ? 'The Cà Phê Journal — Vietnamese Coffee Guides & Stories'
      : routeMeta.title;

    const description = post
      ? post.metaDescription || post.excerpt
      : isListing
      ? 'Explore authentic guides on Vietnamese coffee culture, preparation methods, and classic traditions.'
      : routeMeta.description;

    const rawImage = post?.featuredImage || product?.imageUrl || '/images/hero-ritual.jpg';
    const imageUrl = rawImage.startsWith('http') ? rawImage : `${origin}${rawImage}`;

    document.title = title;

    const setMetaTag = (attributeName: string, attributeValue: string, contentValue: string) => {
      let metaEl = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!metaEl) {
        metaEl = document.createElement('meta');
        metaEl.setAttribute(attributeName, attributeValue);
        document.head.appendChild(metaEl);
      }
      metaEl.setAttribute('content', contentValue);
    };

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', post ? 'article' : product ? 'product' : 'website');
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', imageUrl);
    setMetaTag('property', 'og:site_name', 'Cà Phê — From Vietnam With Love');
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', imageUrl);

    const legalName =
      siteSettings?.legalName?.trim() || 'SuleVina International Ventures (OPC) Private Limited';
    const schemaScriptId = 'caphe-structured-data';
    let scriptEl = document.getElementById(schemaScriptId) as HTMLScriptElement | null;

    let structuredPayload: Record<string, any>;

    if (post) {
      structuredPayload = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription || post.excerpt,
        image: [imageUrl],
        datePublished: post.dateISO || undefined,
        inLanguage: 'en-IN',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        author: {
          '@type': 'Organization',
          name: 'Cà Phê Editorial',
        },
        publisher: {
          '@type': 'Organization',
          name: legalName,
          url: origin,
        },
        articleSection: post.category,
        keywords: post.tags.join(', '),
      };
    } else if (product) {
      const hasPrice = product.basePriceINR > 0;
      structuredPayload = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: [imageUrl],
        brand: {
          '@type': 'Brand',
          name: 'Cà Phê',
        },
        category: product.productFormatLabel || product.category,
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'INR',
          ...(hasPrice ? { price: product.basePriceINR } : {}),
          availability: hasPrice && !product.isOutOfStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/PreOrder',
          seller: {
            '@type': 'Organization',
            name: legalName,
          },
        },
      };
      if (product.reviewsCount > 0 && product.rating > 0) {
        structuredPayload.aggregateRating = {
          '@type': 'AggregateRating',
          ratingValue: product.rating,
          reviewCount: product.reviewsCount,
        };
      }
    } else {
      structuredPayload = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: 'Cà Phê',
            legalName,
            url: 'https://www.caphevietnam.in',
            slogan: 'From Vietnam With Love',
            email: siteSettings?.publicContactEmail || siteSettings?.supportEmail || 'mritunjay.bhardwaj@caphevietnam.in',
          },
          {
            '@type': 'WebSite',
            name: 'Cà Phê — From Vietnam With Love',
            url: 'https://www.caphevietnam.in',
          },
        ],
      };
    }

    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaScriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(structuredPayload);
  }, [post, isListing, activeTab, product, siteSettings]);

  return null;
};
