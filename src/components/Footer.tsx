import React from 'react';
import { Phone, ExternalLink } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/blogData';
import { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0F2942] text-blue-100 border-t border-blue-900 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-blue-900/80">
          {/* Brand & Short Bio */}
          <div>
            <p className="font-serif text-xl font-bold text-white mb-2">
              {AUTHOR_PROFILE.blogTitle}
            </p>
            <p className="text-sm text-blue-200 leading-relaxed max-w-xs">
              {AUTHOR_PROFILE.tagline}
            </p>
          </div>

          {/* Site Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-[#FACC15] mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Me
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('narrative')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Personal Narrative
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('journal')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Journal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Author Contacts */}
          <div>
            <h4 className="text-sm font-semibold text-[#FACC15] mb-3">
              Contact the Author
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href={`tel:${AUTHOR_PROFILE.contact.phone}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span className="tabular-nums">{AUTHOR_PROFILE.contact.phone}</span>
              </a>
              <a
                href={AUTHOR_PROFILE.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span>Facebook Profile</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-blue-300">
          <p>
            Written and curated by {AUTHOR_PROFILE.authorName} · Grade 12 HUMSS Student
          </p>
          <p>
            {AUTHOR_PROFILE.blogTitle} Personal Blog
          </p>
        </div>
      </div>
    </footer>
  );
};
