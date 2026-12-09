import React, { useState, useMemo } from 'react';
import { BlogPost } from '../types';
import { BLOG_POSTS } from '../data/blogPosts';
import { BlogSEO } from './BlogSEO';
import { OptimizedImage } from './OptimizedImage';
import {
  Clock,
  ArrowRight,
  Search,
  ShoppingBag,
  Coffee,
  CheckCircle2,
} from 'lucide-react';

interface BlogListingPageProps {
  onSelectPost: (post: BlogPost) => void;
  onNavigateToShop: () => void;
}

export const BlogListingPage: React.FC<BlogListingPageProps> = ({
  onSelectPost,
  onNavigateToShop,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    const cats = ['All'];
    BLOG_POSTS.forEach((p) => {
      if (!cats.includes(p.category)) {
        cats.push(p.category);
      }
    });
    return cats;
  }, []);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPost = BLOG_POSTS[0];

  return (
    <div className="w-full max-w-full overflow-hidden bg-[#fcfbf7] py-10 sm:py-14 font-sans text-[#140d09]">
      <BlogSEO isListing={true} />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#9c7e54] block">
            The Cà Phê Journal
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#140d09] tracking-tight font-serif">
            Stories, Preparation Guides & Origins
          </h1>
          <div className="w-12 h-px bg-[#c5a880] mx-auto" />
          <p className="text-sm sm:text-base text-[#4a3f37] font-light leading-relaxed max-w-2xl mx-auto">
            Explore Vietnam’s rich coffee heritage—from Phin filter traditions and condensed milk classics to everyday instant convenience.
          </p>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-[#c5a880]/25 pb-5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] whitespace-nowrap border transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#140d09] text-[#c5a880] border-[#140d09] font-medium'
                    : 'bg-white text-[#5e524b] hover:text-[#140d09] border-[#c5a880]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#8c827a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#c5a880]/35 text-xs text-[#140d09] placeholder:text-[#8c827a] focus:outline-none focus:border-[#140d09]"
            />
          </div>
        </div>

        {/* Featured Guide */}
        {selectedCategory === 'All' && !searchQuery && featuredPost && (
          <div className="bg-white border border-[#c5a880]/35 overflow-hidden group">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-96 overflow-hidden bg-[#140d09]">
                <OptimizedImage
                  src={featuredPost.featuredImage}
                  alt={featuredPost.imageCaption || featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 bg-[#140d09]/90 text-[#c5a880] text-[10px] font-medium uppercase px-3 py-1 tracking-[0.2em] border border-[#c5a880]/40">
                  Featured Guide
                </span>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#6e635d]">
                  <span className="font-medium text-[#9c7e54] uppercase tracking-[0.16em] text-[11px]">
                    {featuredPost.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <h2
                  onClick={() => onSelectPost(featuredPost)}
                  className="text-2xl lg:text-3xl font-normal text-[#140d09] group-hover:text-[#9c7e54] transition-colors leading-tight font-serif cursor-pointer"
                >
                  {featuredPost.title}
                </h2>

                <p className="text-xs sm:text-sm text-[#4a3f37] font-light leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[#c5a880]/20">
                  <span className="text-[11px] text-[#6e635d]">By Cà Phê Editorial</span>
                  <button
                    type="button"
                    onClick={() => onSelectPost(featuredPost)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[#140d09] hover:text-[#9c7e54] cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Articles Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-normal text-[#140d09] font-serif">
              {selectedCategory === 'All'
                ? 'All Articles & Guides'
                : `${selectedCategory} (${filteredPosts.length})`}
            </h3>
            <span className="text-xs text-[#6e635d] tabular-nums">
              Showing {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 bg-white border border-[#c5a880]/30 p-8 space-y-4">
              <Coffee className="w-8 h-8 text-[#9c7e54] mx-auto" />
              <h4 className="text-base font-serif text-[#140d09]">No articles found</h4>
              <p className="text-xs text-[#5e524b] font-light max-w-sm mx-auto">
                Try clearing your filters or searching another coffee term.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 bg-[#140d09] text-[#c5a880] text-xs uppercase tracking-[0.16em] font-medium cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => onSelectPost(post)}
                  className="bg-white border border-[#c5a880]/30 hover:border-[#140d09] overflow-hidden transition-colors flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="relative aspect-4/3 overflow-hidden bg-[#140d09]">
                      <OptimizedImage
                        src={post.featuredImage}
                        alt={post.imageCaption || post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    <div className="p-6 space-y-2.5">
                      <div className="flex items-center gap-2 text-[11px] text-[#6e635d]">
                        <span className="text-[#9c7e54] uppercase tracking-[0.16em] font-medium">
                          {post.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h4 className="text-lg font-serif font-normal text-[#140d09] group-hover:text-[#9c7e54] transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h4>

                      <p className="text-xs text-[#4a3f37] font-light leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-5 pt-3 border-t border-[#c5a880]/15 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-[#8c827a]">By Cà Phê Editorial</span>
                    <span className="inline-flex items-center gap-1 uppercase tracking-[0.14em] text-[11px] font-medium text-[#140d09]">
                      <span>Read</span>
                      <ArrowRight className="w-3 h-3 text-[#9c7e54]" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#140d09] text-[#fcfbf7] p-8 sm:p-10 border border-[#c5a880]/35">
          <div className="max-w-2xl space-y-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#c5a880] block">
              Cà Phê · Launching Soon in India
            </span>
            <h3 className="text-2xl sm:text-3xl font-normal text-[#fcfbf7] font-serif">
              Explore Our Planned Coffee Range
            </h3>
            <p className="text-xs sm:text-sm text-[#d7cfc7] font-light leading-relaxed">
              Discover Vietnamese 3-in-1 Instant Coffee, Pure Vietnamese Instant Black Coffee, Coconut Coffee, Chocolate Coffee, Iced Mocha, and the Discovery Tasting Pack.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onNavigateToShop}
                className="bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] text-xs font-semibold uppercase tracking-[0.16em] px-6 py-3 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Explore Coffee Collections</span>
              </button>
              <div className="flex items-center gap-1.5 text-xs text-[#c8bfb7]">
                <CheckCircle2 className="w-4 h-4 text-[#c5a880]" />
                <span>Single-serve convenience sachets</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
