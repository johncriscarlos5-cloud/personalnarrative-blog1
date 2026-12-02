import React from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { AUTHOR_PROFILE, BLOG_POSTS, BlogPost } from '../data/blogData';

interface JournalViewProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  selectedPost: BlogPost | null;
  onSelectPost: (post: BlogPost | null) => void;
}

const CATEGORIES = [
  'All Entries',
  'Personal Narrative',
  'HUMSS Reflections',
  'Family & Roots',
  'Campus & Life',
];

export const JournalView: React.FC<JournalViewProps> = ({
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory,
  selectedPost,
  onSelectPost,
}) => {
  // Single Article Reader View
  if (selectedPost) {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => onSelectPost(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#0F2942] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all entries</span>
        </button>

        <article className="rounded-2xl bg-white border border-blue-100 p-6 sm:p-10">
          <header className="pb-6 border-b border-blue-100 mb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
              <span className="font-semibold text-[#1D4ED8]">
                {selectedPost.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>By {AUTHOR_PROFILE.authorName}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{selectedPost.date}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{selectedPost.readTime}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2942] leading-tight mb-3">
              {selectedPost.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {selectedPost.subtitle}
            </p>
          </header>

          <div className="max-w-prose space-y-5 text-[16px] text-slate-800 leading-[1.8]">
            {selectedPost.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#1D4ED8]'
                    : undefined
                }
              >
                {p}
              </p>
            ))}

            {selectedPost.pullQuote && (
              <blockquote className="my-8 py-6 border-y border-blue-200 text-center">
                <p className="font-serif italic text-xl sm:text-2xl font-semibold text-[#0F2942]">
                  &ldquo;{selectedPost.pullQuote}&rdquo;
                </p>
              </blockquote>
            )}
          </div>
        </article>
      </div>
    );
  }

  // Filter posts by category + search query
  const trimmed = searchQuery.trim().toLowerCase();
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      activeCategory === 'All Entries' || post.category === activeCategory;
    if (!matchesCategory) return false;
    if (!trimmed) return true;
    return (
      post.title.toLowerCase().includes(trimmed) ||
      post.subtitle.toLowerCase().includes(trimmed) ||
      post.category.toLowerCase().includes(trimmed) ||
      post.excerpt.toLowerCase().includes(trimmed) ||
      post.paragraphs.some((p) => p.toLowerCase().includes(trimmed))
    );
  });

  return (
    <div className="space-y-8">
      {/* Journal Header & Search / Filter Toolbar */}
      <section className="rounded-2xl bg-white border border-blue-100 p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">
            Student Archive · By {AUTHOR_PROFILE.authorName}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2942] mb-2">
            Journal &amp; Reflections
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Every essay, personal narrative, and HUMSS study reflection written throughout my senior year.
          </p>
        </div>

        {/* Inline Search Input */}
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-[#2563EB] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter entries by keyword..."
            aria-label="Filter journal entries"
            className="w-full pl-10 pr-9 py-2.5 text-sm text-[#0F2942] bg-[#F8FAFC] border border-blue-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#0F2942] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter entries by category"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8FAFC] border border-blue-100 rounded-xl w-fit max-w-full"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#0F2942] text-white'
                    : 'text-slate-600 hover:text-[#0F2942] hover:bg-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtered Results */}
      {filteredPosts.length > 0 ? (
        <div className="space-y-5">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl bg-white border border-blue-100 p-6 sm:p-8 hover:border-blue-300 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2.5">
                <span className="font-semibold text-[#1D4ED8]">
                  {post.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>By {AUTHOR_PROFILE.authorName}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{post.date}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{post.readTime}</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#0F2942] leading-snug mb-2">
                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="text-left hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  {post.title}
                </button>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5 max-w-2xl">
                {post.excerpt}
              </p>
              <button
                type="button"
                onClick={() => onSelectPost(post)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#0F2942] transition-colors cursor-pointer"
              >
                <span>Read full entry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-white border border-blue-100 p-10 text-center space-y-3">
          <p className="font-serif text-xl font-bold text-[#0F2942]">
            No matching entries found
          </p>
          <p className="text-sm text-slate-600">
            Try clearing your search filter or switching to &ldquo;All Entries&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onSelectCategory('All Entries');
            }}
            className="inline-flex items-center px-4 py-2 text-xs font-semibold text-[#0F2942] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
