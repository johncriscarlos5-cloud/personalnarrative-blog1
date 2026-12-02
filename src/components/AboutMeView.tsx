import React from 'react';
import { Phone, ExternalLink, ArrowRight } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/blogData';
import { PageRoute } from './Navbar';

interface AboutMeViewProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutMeView: React.FC<AboutMeViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-10">
      {/* Typographic Editorial Header & Bio */}
      <section className="rounded-2xl bg-white border border-blue-100 p-6 sm:p-8 lg:p-10">
        <div className="max-w-3xl space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8] mb-2">
              About Me · {AUTHOR_PROFILE.authorName} · {AUTHOR_PROFILE.role}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2942] leading-tight">
              John Cris Carlos — A Grade 12 HUMSS Student Writing Through Senior Year
            </h1>
          </div>

          <div className="space-y-4 text-base text-slate-700 leading-relaxed pt-2 border-t border-blue-100">
            {AUTHOR_PROFILE.aboutBio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* What Shapes My Writing */}
      <section aria-labelledby="humss-focus-heading">
        <h2
          id="humss-focus-heading"
          className="font-serif text-2xl font-bold text-[#0F2942] mb-5"
        >
          What Shapes My Writing
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {AUTHOR_PROFILE.interests.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-xl bg-white border border-blue-100 p-6"
            >
              <p className="text-xs font-semibold text-[#1D4ED8] tabular-nums mb-1.5">
                0{idx + 1}.
              </p>
              <h3 className="font-serif text-lg font-bold text-[#0F2942] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Memory Callout */}
      <section className="rounded-2xl bg-[#FEFCE8] border border-[#FDE047] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold text-[#0F2942]">
            Favorite Essay on This Site
          </p>
          <h2 className="font-serif text-2xl font-bold text-[#0F2942]">
            Read My La Union Core Memory (March 9, 2019)
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            If you are visiting my blog for the first time, start with my personal narrative about Elyu—warm hospitality, family jokes, dancing waves, and a sunset coffee hunt.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('narrative')}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Read Narrative</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Contact Details Card */}
      <section className="rounded-2xl bg-white border border-blue-100 p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-[#0F2942] mb-2">
          Connect With {AUTHOR_PROFILE.authorName}
        </h2>
        <p className="text-sm text-slate-600 mb-6">
          Feel free to reach out if you are a fellow HUMSS student, teacher, or reader who enjoyed any of my stories.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={`tel:${AUTHOR_PROFILE.contact.phone}`}
            className="flex items-center gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-blue-100 hover:border-blue-300 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] flex items-center justify-center text-[#1D4ED8] shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Mobile Number</p>
              <p className="text-sm font-semibold text-[#0F2942] tabular-nums">
                {AUTHOR_PROFILE.contact.phone}
              </p>
            </div>
          </a>

          <a
            href={AUTHOR_PROFILE.contact.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-blue-100 hover:border-blue-300 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-[#FEF9C3] flex items-center justify-center text-[#0F2942] shrink-0">
              <ExternalLink className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Facebook</p>
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Visit My Facebook Profile
              </p>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
};
