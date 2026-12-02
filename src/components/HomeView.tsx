import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { AUTHOR_PROFILE, BLOG_POSTS, BlogPost } from '../data/blogData';
import { PageRoute } from './Navbar';

interface HomeViewProps {
  onNavigate: (page: PageRoute) => void;
  onSelectPost: (post: BlogPost) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectPost,
}) => {
  const featuredNarrative = BLOG_POSTS[0];
  const recentPosts = BLOG_POSTS.slice(1);

  return (
    <div className="space-y-12">
      {/* Hero Section with Short Introduction */}
      <section className="rounded-2xl bg-[#F8FAFC] border border-blue-100 p-6 sm:p-8 lg:p-10">
        <div className="max-w-3xl space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide mb-3">
              {AUTHOR_PROFILE.authorName} · {AUTHOR_PROFILE.role} · {AUTHOR_PROFILE.schoolStrand}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#0F2942] leading-[1.15] tracking-tight mb-4">
              Stories from Senior Year, Family Tables, and Coastal Sunsets.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              Welcome to my personal blog. {AUTHOR_PROFILE.shortIntro} Here I share my personal narratives, HUMSS reflections, and moments worth remembering.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('narrative')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F2942] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Read My La Union Narrative</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1D4ED8] bg-white hover:bg-blue-50 border border-blue-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>About Me</span>
            </button>
          </div>
        </div>
      </section>

      {/* About Me Preview Section */}
      <section
        aria-labelledby="home-about-heading"
        className="rounded-2xl bg-white border border-blue-100 p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-blue-100">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8] mb-1">
              Introduction
            </p>
            <h2
              id="home-about-heading"
              className="font-serif text-2xl font-bold text-[#0F2942]"
            >
              About {AUTHOR_PROFILE.authorName}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#0F2942] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <span>More about me</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-5 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-3 text-[15px] text-slate-700 leading-relaxed">
            <p>{AUTHOR_PROFILE.aboutBio[0]}</p>
            <p>{AUTHOR_PROFILE.aboutBio[1]}</p>
          </div>
          <div className="rounded-xl bg-[#EFF6FF] p-5 flex flex-col justify-between space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8] mb-2">
                Quick Profile
              </p>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Author</dt>
                  <dd className="font-semibold text-[#0F2942] text-right">
                    {AUTHOR_PROFILE.authorName}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Strand</dt>
                  <dd className="font-semibold text-[#0F2942]">Grade 12 HUMSS</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Age</dt>
                  <dd className="font-semibold text-[#0F2942] tabular-nums">18</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Favorite Trip</dt>
                  <dd className="font-semibold text-[#0F2942]">La Union (Elyu)</dd>
                </div>
              </dl>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full py-2 px-3 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* Featured Personal Narrative Spotlight */}
      <section aria-labelledby="featured-narrative-heading">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="featured-narrative-heading"
            className="font-serif text-2xl font-bold text-[#0F2942]"
          >
            Featured Personal Narrative
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('narrative')}
            className="text-sm font-semibold text-[#1D4ED8] hover:text-[#0F2942] transition-colors cursor-pointer"
          >
            Open story
          </button>
        </div>

        <article className="rounded-2xl bg-[#0F2942] text-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#FDE047] mb-3">
            <span>{featuredNarrative.category}</span>
            <span aria-hidden="true">·</span>
            <span>By {AUTHOR_PROFILE.authorName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{featuredNarrative.date}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{featuredNarrative.readTime}</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug mb-3">
            {featuredNarrative.title}
          </h3>
          <p className="text-blue-100 text-base leading-relaxed max-w-2xl mb-6">
            {featuredNarrative.excerpt}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('narrative')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F2942] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Full Narrative</span>
          </button>
        </article>
      </section>

      {/* Recent HUMSS Student Journal Entries */}
      <section aria-labelledby="recent-entries-heading">
        <div className="flex items-center justify-between mb-5">
          <h2
            id="recent-entries-heading"
            className="font-serif text-2xl font-bold text-[#0F2942]"
          >
            Recent Journal Entries
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('journal')}
            className="text-sm font-semibold text-[#1D4ED8] hover:text-[#0F2942] transition-colors cursor-pointer"
          >
            View all entries
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recentPosts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between rounded-xl bg-white border border-blue-100 p-6 hover:border-blue-300 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2.5">
                  <span className="font-semibold text-[#1D4ED8]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{post.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{post.readTime}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#0F2942] leading-snug mb-2">
                  <button
                    type="button"
                    onClick={() => onSelectPost(post)}
                    className="text-left hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    {post.title}
                  </button>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {post.excerpt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectPost(post)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#0F2942] transition-colors self-start cursor-pointer"
              >
                <span>Read entry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
