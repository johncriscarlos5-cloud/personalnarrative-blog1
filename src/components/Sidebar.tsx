import React from 'react';
import { Search, X, ArrowUpRight, Phone, ExternalLink } from 'lucide-react';
import { AUTHOR_PROFILE, BLOG_POSTS, BlogPost } from '../data/blogData';
import { PageRoute } from './Navbar';

interface SidebarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectPost: (post: BlogPost) => void;
  onSelectCategory: (category: string) => void;
  onNavigate: (page: PageRoute) => void;
  activeCategory: string;
}

const CATEGORIES = [
  'All Entries',
  'Personal Narrative',
  'HUMSS Reflections',
  'Family & Roots',
  'Campus & Life',
];

export const Sidebar: React.FC<SidebarProps> = ({
  searchQuery,
  onSearchChange,
  onSelectPost,
  onSelectCategory,
  onNavigate,
  activeCategory,
}) => {
  const trimmed = searchQuery.trim().toLowerCase();
  const matchingPosts = trimmed
    ? BLOG_POSTS.filter(
        (post) =>
          post.title.toLowerCase().includes(trimmed) ||
          post.subtitle.toLowerCase().includes(trimmed) ||
          post.category.toLowerCase().includes(trimmed) ||
          post.excerpt.toLowerCase().includes(trimmed) ||
          post.paragraphs.some((p) => p.toLowerCase().includes(trimmed))
      )
    : [];

  const getCategoryCount = (cat: string) => {
    if (cat === 'All Entries') return BLOG_POSTS.length;
    return BLOG_POSTS.filter((p) => p.category === cat).length;
  };

  return (
    <aside className="space-y-6" aria-label="Blog sidebar">
      {/* Search Bar Widget */}
      <section className="p-5 rounded-xl bg-white border border-blue-100">
        <label
          htmlFor="blog-sidebar-search"
          className="block font-serif text-base font-semibold text-[#0F2942] mb-3"
        >
          Search the Blog
        </label>
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#2563EB] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="blog-sidebar-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search La Union, HUMSS, coffee..."
            className="w-full pl-10 pr-9 py-2.5 text-sm text-[#0F2942] bg-[#F8FAFC] border border-blue-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#0F2942] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Live Search Results */}
        {trimmed && (
          <div className="mt-3 pt-3 border-t border-blue-100">
            <p className="text-xs text-slate-500 mb-2 tabular-nums">
              {matchingPosts.length}{' '}
              {matchingPosts.length === 1 ? 'entry found' : 'entries found'}
            </p>
            {matchingPosts.length > 0 ? (
              <ul className="space-y-2">
                {matchingPosts.map((post) => (
                  <li key={post.id}>
                    <button
                      type="button"
                      onClick={() => onSelectPost(post)}
                      className="w-full text-left p-2.5 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer group"
                    >
                      <p className="text-xs font-medium text-[#1D4ED8]">
                        {post.category}
                      </p>
                      <p className="text-sm font-medium text-[#0F2942] group-hover:text-[#1D4ED8] line-clamp-2 mt-0.5">
                        {post.title}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500 py-1">
                No entries matched &ldquo;{searchQuery}&rdquo;. Try &ldquo;La Union&rdquo;, &ldquo;HUMSS&rdquo;, or &ldquo;coffee&rdquo;.
              </p>
            )}
          </div>
        )}
      </section>

      {/* Student Author Profile Card (Typographic, No Picture) */}
      <section className="p-5 rounded-xl bg-[#F8FAFC] border border-blue-100">
        <div className="mb-3">
          <p className="text-xs font-medium text-[#1D4ED8] mb-0.5">
            About the Author
          </p>
          <h2 className="font-serif text-lg font-bold text-[#0F2942]">
            {AUTHOR_PROFILE.authorName}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {AUTHOR_PROFILE.role}
          </p>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed mb-4">
          {AUTHOR_PROFILE.shortIntro}
        </p>
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#0F2942] transition-colors cursor-pointer"
        >
          <span>Read full About Me</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </section>

      {/* Featured Core Memory Spotlight */}
      <section className="p-5 rounded-xl bg-[#0F2942] text-white">
        <p className="text-xs font-medium text-[#FDE047] mb-1.5">
          Featured Narrative · March 9, 2019
        </p>
        <h3 className="font-serif text-lg font-semibold text-white leading-snug mb-2">
          Core Memory in La Union
        </h3>
        <p className="text-sm text-blue-100 leading-relaxed mb-4">
          Warm smiles, home-cooked food, dancing waves, and a sunset coffee hunt in Elyu.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('narrative')}
          className="w-full px-4 py-2.5 text-xs font-semibold text-[#0F2942] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors cursor-pointer"
        >
          Open Personal Narrative
        </button>
      </section>

      {/* Topics / Categories */}
      <section className="p-5 rounded-xl bg-white border border-blue-100">
        <h3 className="font-serif text-base font-semibold text-[#0F2942] mb-3">
          Blog Topics
        </h3>
        <ul className="divide-y divide-blue-50">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(category);
                    onNavigate('journal');
                  }}
                  className={`w-full py-2.5 flex items-center justify-between text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#1D4ED8] font-semibold'
                      : 'text-slate-600 hover:text-[#0F2942]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="text-xs text-slate-400 tabular-nums">
                    {getCategoryCount(category)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Direct Contacts */}
      <section className="p-5 rounded-xl bg-white border border-blue-100">
        <h3 className="font-serif text-base font-semibold text-[#0F2942] mb-3">
          Say Hello
        </h3>
        <div className="space-y-2.5 text-sm">
          <a
            href={`tel:${AUTHOR_PROFILE.contact.phone}`}
            className="flex items-center gap-2.5 text-slate-700 hover:text-[#1D4ED8] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
            <span className="tabular-nums font-medium">
              {AUTHOR_PROFILE.contact.phone}
            </span>
          </a>
          <a
            href={AUTHOR_PROFILE.contact.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-slate-700 hover:text-[#1D4ED8] transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-[#2563EB] shrink-0" />
            <span className="font-medium">Facebook Profile</span>
          </a>
        </div>
      </section>
    </aside>
  );
};
