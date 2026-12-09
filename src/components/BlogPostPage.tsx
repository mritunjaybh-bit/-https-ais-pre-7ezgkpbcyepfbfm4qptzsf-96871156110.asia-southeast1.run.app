import React, { useState } from 'react';
import { BlogPost } from '../types';
import { getRecentBlogPosts } from '../data/blogPosts';
import { BlogSEO } from './BlogSEO';
import { OptimizedImage } from './OptimizedImage';
import {
  ArrowLeft,
  Clock,
  Share2,
  Check,
  ShoppingBag,
  ChevronRight,
  Quote,
  Lightbulb,
} from 'lucide-react';

interface BlogPostPageProps {
  post: BlogPost;
  onBackToBlog: () => void;
  onNavigateToShop: () => void;
  onSelectRelatedPost: (post: BlogPost) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  post,
  onBackToBlog,
  onNavigateToShop,
  onSelectRelatedPost,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const relatedPosts = getRecentBlogPosts(post.slug, 2);

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2500);
      });
    }
  };

  return (
    <article className="w-full max-w-full overflow-hidden bg-[#fcfbf7] py-8 sm:py-12 font-sans text-[#140d09]">
      <BlogSEO post={post} />

      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#c5a880]/25 pb-4">
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={onBackToBlog}
              className="inline-flex items-center gap-1.5 font-medium text-[#9c7e54] hover:text-[#140d09] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Journal</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#8c827a]" />
            <span className="text-[#6e635d] truncate max-w-[240px]">
              {post.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onNavigateToShop}
              className="inline-flex items-center gap-1.5 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] text-xs uppercase tracking-[0.14em] font-medium px-3.5 py-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Explore Coffee</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1 bg-white border border-[#c5a880]/40 text-[#4a3f37] hover:text-[#140d09] text-xs px-3 py-2 transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#9c7e54]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Post Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#6e635d]">
            <span className="font-medium text-[#9c7e54] uppercase tracking-[0.18em] text-[11px]">
              {post.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-normal text-[#140d09] leading-tight tracking-tight font-serif">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-[#4a3f37] leading-relaxed font-light">
            {post.excerpt}
          </p>

          <div className="pt-3 border-t border-[#c5a880]/20 text-xs text-[#6e635d]">
            By Cà Phê Editorial · Vietnamese Coffee Tradition
          </div>
        </header>

        {/* Featured Image */}
        <figure className="space-y-2">
          <div className="w-full h-72 sm:h-96 overflow-hidden border border-[#c5a880]/30 bg-[#140d09]">
            <OptimizedImage
              src={post.featuredImage}
              alt={post.imageCaption || post.title}
              className="w-full h-full object-cover"
            />
          </div>
          {post.imageCaption && (
            <figcaption className="text-center text-[11px] text-[#8c827a] italic">
              {post.imageCaption}
            </figcaption>
          )}
        </figure>

        {/* Article Body */}
        <div className="space-y-6 text-[#140d09] leading-relaxed font-light text-sm sm:text-base">
          {post.content.map((block, idx) => {
            switch (block.type) {
              case 'paragraph':
                return (
                  <p key={idx} className="text-[#3a312a] leading-relaxed">
                    {block.text}
                  </p>
                );
              case 'heading':
                return block.level === 2 ? (
                  <h2
                    key={idx}
                    className="text-xl sm:text-2xl font-normal text-[#140d09] pt-4 border-b border-[#c5a880]/20 pb-2 font-serif"
                  >
                    {block.text}
                  </h2>
                ) : (
                  <h3 key={idx} className="text-lg sm:text-xl font-normal text-[#9c7e54] pt-2 font-serif">
                    {block.text}
                  </h3>
                );
              case 'list':
                return block.ordered ? (
                  <ol key={idx} className="space-y-2 list-decimal pl-5 text-[#3a312a] text-sm">
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx}>{item}</li>
                    ))}
                  </ol>
                ) : (
                  <ul key={idx} className="space-y-2 list-disc pl-5 text-[#3a312a] text-sm">
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx}>{item}</li>
                    ))}
                  </ul>
                );
              case 'callout':
                return (
                  <div key={idx} className="my-4 p-5 bg-[#f8f5ee] border border-[#c5a880]/35 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#9c7e54] uppercase tracking-[0.16em]">
                      <Lightbulb className="w-4 h-4" />
                      <span>{block.title || 'Preparation Note'}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#3a312a] leading-relaxed">{block.text}</p>
                  </div>
                );
              case 'quote':
                return (
                  <blockquote key={idx} className="my-6 p-6 bg-white border border-[#c5a880]/35 space-y-2">
                    <Quote className="w-5 h-5 text-[#c5a880]" />
                    <p className="text-base sm:text-lg italic text-[#140d09] font-serif">
                      &ldquo;{block.text}&rdquo;
                    </p>
                    {block.author && (
                      <cite className="block text-xs font-medium text-[#9c7e54] not-italic">
                        — {block.author}
                      </cite>
                    )}
                  </blockquote>
                );
              case 'image':
                return (
                  <figure key={idx} className="my-6 space-y-2">
                    <OptimizedImage src={block.url} alt={block.alt} className="w-full border border-[#c5a880]/30" />
                    {block.caption && (
                      <figcaption className="text-center text-[11px] text-[#8c827a] italic">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              default:
                return null;
            }
          })}
        </div>

        {/* Tags */}
        <div className="pt-6 border-t border-[#c5a880]/25 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6e635d]">
            <span>Topics:</span>
            <span>{post.tags.join(' · ')}</span>
          </div>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9c7e54] hover:text-[#140d09] cursor-pointer"
          >
            {copiedLink ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            <span>{copiedLink ? 'Link Copied' : 'Share Article'}</span>
          </button>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#140d09] text-[#fcfbf7] p-7 border border-[#c5a880]/35 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#c5a880] block">
              Cà Phê · From Vietnam With Love
            </span>
            <h4 className="text-xl font-normal text-[#fcfbf7] font-serif">
              Discover Our Planned Coffee Range
            </h4>
            <p className="text-xs text-[#c8bfb7] font-light max-w-md">
              Explore Vietnamese Originals, Signature Flavours, and Discovery Packs crafted for India.
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateToShop}
            className="shrink-0 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs uppercase tracking-[0.16em] font-semibold px-5 py-3 transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explore Coffee</span>
          </button>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="pt-6 border-t border-[#c5a880]/25 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-normal text-[#140d09] font-serif">
                More From The Journal
              </h3>
              <button
                type="button"
                onClick={onBackToBlog}
                className="text-xs font-medium text-[#9c7e54] hover:text-[#140d09] cursor-pointer"
              >
                All Articles &rarr;
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => onSelectRelatedPost(rel)}
                  className="bg-white border border-[#c5a880]/30 hover:border-[#140d09] p-4 transition-colors cursor-pointer flex gap-3 group"
                >
                  <OptimizedImage
                    src={rel.featuredImage}
                    alt={rel.imageCaption || rel.title}
                    className="w-20 h-20 object-cover shrink-0 bg-[#140d09]"
                  />
                  <div className="space-y-1 min-w-0">
                    <span className="text-[10px] font-medium text-[#9c7e54] uppercase tracking-wider block">
                      {rel.category}
                    </span>
                    <h5 className="text-xs font-serif text-[#140d09] group-hover:text-[#9c7e54] line-clamp-2 leading-snug">
                      {rel.title}
                    </h5>
                    <span className="text-[10px] text-[#8c827a] block">{rel.readTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
