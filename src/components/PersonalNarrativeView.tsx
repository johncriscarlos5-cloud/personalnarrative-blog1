import React, { useEffect, useState } from 'react';
import { ArrowLeft, Heart, Share2, Check, MessageSquare } from 'lucide-react';
import { AUTHOR_PROFILE, BLOG_POSTS, ELYU_TIMELINE } from '../data/blogData';
import { PageRoute } from './Navbar';

interface PersonalNarrativeViewProps {
  onNavigate: (page: PageRoute) => void;
}

interface ReaderNote {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

export const PersonalNarrativeView: React.FC<PersonalNarrativeViewProps> = ({
  onNavigate,
}) => {
  const narrative = BLOG_POSTS[0];
  const [readProgress, setReadProgress] = useState(0);
  const [liked, setLiked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('elyu_liked') === 'true';
    } catch {
      return false;
    }
  });
  const [likeCount, setLikeCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('elyu_like_count');
      return saved ? parseInt(saved, 10) : 24;
    } catch {
      return 24;
    }
  });
  const [copied, setCopied] = useState(false);

  const [notes, setNotes] = useState<ReaderNote[]>(() => {
    try {
      const saved = localStorage.getItem('elyu_reader_notes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [noteName, setNoteName] = useState('');
  const [noteMessage, setNoteMessage] = useState('');
  const [noteFeedback, setNoteFeedback] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLike = () => {
    const nextLiked = !liked;
    const nextCount = nextLiked ? likeCount + 1 : Math.max(0, likeCount - 1);
    setLiked(nextLiked);
    setLikeCount(nextCount);
    try {
      localStorage.setItem('elyu_liked', String(nextLiked));
      localStorage.setItem('elyu_like_count', String(nextCount));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteName.trim() || !noteMessage.trim()) {
      setNoteFeedback('Please write both your name and a short reflection.');
      return;
    }
    const newNote: ReaderNote = {
      id: String(Date.now()),
      name: noteName.trim(),
      message: noteMessage.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    try {
      localStorage.setItem('elyu_reader_notes', JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
    setNoteName('');
    setNoteMessage('');
    setNoteFeedback('Thank you for leaving a note on my narrative.');
  };

  return (
    <div className="space-y-8">
      {/* Subtle Top Reading Progress Line */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-1 bg-blue-50 z-30 pointer-events-none"
      >
        <div
          className="h-full bg-[#FACC15] transition-[width] duration-100"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Breadcrumb Back Navigation */}
      <div>
        <button
          type="button"
          onClick={() => onNavigate('journal')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#0F2942] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Journal</span>
        </button>
      </div>

      {/* Main Personal Narrative Article */}
      <article className="rounded-2xl bg-white border border-blue-100 p-6 sm:p-10">
        {/* Archival Header */}
        <header className="pb-6 border-b border-blue-100 mb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
            <span className="font-semibold text-[#1D4ED8]">
              {narrative.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>By {AUTHOR_PROFILE.authorName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{narrative.date}</span>
            <span aria-hidden="true">·</span>
            <span>La Union (Elyu)</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{narrative.readTime}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2942] leading-tight mb-3">
            {narrative.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {narrative.subtitle}
          </p>
        </header>

        {/* Narrative Body Prose */}
        <div className="max-w-prose space-y-5 text-[16px] sm:text-[17px] text-slate-800 leading-[1.8]">
          {narrative.paragraphs.map((paragraph, index) => {
            if (index === 0) {
              return (
                <p
                  key={index}
                  className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#1D4ED8]"
                >
                  {paragraph}
                </p>
              );
            }
            if (index === narrative.paragraphs.length - 1) {
              return (
                <blockquote
                  key={index}
                  className="my-8 py-6 border-y border-blue-200 text-center"
                >
                  <p className="font-serif italic text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                    &ldquo;{paragraph}&rdquo;
                  </p>
                </blockquote>
              );
            }
            return <p key={index}>{paragraph}</p>;
          })}
        </div>

        {/* Author Byline & Interactive Actions */}
        <div className="mt-8 pt-6 border-t border-blue-100 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#0F2942]">
              Written by {AUTHOR_PROFILE.authorName} · Grade 12 HUMSS Student
            </p>
            <p className="text-xs text-slate-500">
              Trip Date: March 9, 2019 · Destination: La Union
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleLike}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                liked
                  ? 'bg-[#FEF9C3] border-[#FACC15] text-[#0F2942]'
                  : 'bg-white border-blue-200 text-[#0F2942] hover:bg-blue-50'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${
                  liked ? 'fill-[#EAB308] text-[#0F2942]' : 'text-[#2563EB]'
                }`}
              />
              <span className="tabular-nums">Appreciate ({likeCount})</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>Share Story</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>

      {/* Memory Timeline from March 9, 2019 */}
      <section
        aria-labelledby="timeline-heading"
        className="rounded-2xl bg-[#F8FAFC] border border-blue-100 p-6 sm:p-8"
      >
        <h2
          id="timeline-heading"
          className="font-serif text-2xl font-bold text-[#0F2942] mb-2"
        >
          Moments From That Day — March 9, 2019
        </h2>
        <p className="text-sm text-slate-600 mb-6">
          How an ordinary family visit unfolded from morning arrival to night reflection.
        </p>

        <ol className="space-y-4">
          {ELYU_TIMELINE.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl bg-white border border-blue-100 p-5 flex flex-col sm:flex-row sm:items-start gap-4"
            >
              <div className="sm:w-36 shrink-0">
                <p className="text-xs font-semibold text-[#1D4ED8] tabular-nums">
                  0{index + 1} · {step.time}
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0F2942] mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Reader Notes / Reflections */}
      <section
        aria-labelledby="reader-notes-heading"
        className="rounded-2xl bg-white border border-blue-100 p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 mb-2">
          <MessageSquare className="w-5 h-5 text-[#1D4ED8]" />
          <h2
            id="reader-notes-heading"
            className="font-serif text-2xl font-bold text-[#0F2942]"
          >
            Leave a Reader Note
          </h2>
        </div>
        <p className="text-sm text-slate-600 mb-6">
          Share a thought about this La Union story or your own favorite unexpected trip.
        </p>

        <form onSubmit={handleNoteSubmit} className="space-y-4 mb-6">
          <div>
            <label
              htmlFor="reader-name"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Your Name
            </label>
            <input
              id="reader-name"
              type="text"
              value={noteName}
              onChange={(e) => setNoteName(e.target.value)}
              placeholder="e.g., classmate, friend, or reader"
              className="w-full px-3.5 py-2.5 text-sm text-[#0F2942] bg-[#F8FAFC] border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white"
            />
          </div>
          <div>
            <label
              htmlFor="reader-message"
              className="block text-xs font-semibold text-[#0F2942] mb-1.5"
            >
              Your Reflection
            </label>
            <textarea
              id="reader-message"
              rows={3}
              value={noteMessage}
              onChange={(e) => setNoteMessage(e.target.value)}
              placeholder="Write a short note..."
              className="w-full px-3.5 py-2.5 text-sm text-[#0F2942] bg-[#F8FAFC] border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-[#0F2942] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors cursor-pointer"
            >
              Post Note
            </button>
            {noteFeedback && (
              <p className="text-xs font-medium text-[#1D4ED8]">{noteFeedback}</p>
            )}
          </div>
        </form>

        {notes.length > 0 && (
          <div className="pt-6 border-t border-blue-100 space-y-3">
            <h3 className="text-xs font-semibold text-slate-500">
              Reader Notes ({notes.length})
            </h3>
            {notes.map((n) => (
              <div
                key={n.id}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-blue-100"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="text-sm font-semibold text-[#0F2942]">
                    {n.name}
                  </p>
                  <p className="text-xs text-slate-400 tabular-nums">
                    {n.createdAt}
                  </p>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {n.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
