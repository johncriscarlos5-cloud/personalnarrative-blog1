import React, { useState } from 'react';
import { Phone, ExternalLink, Copy, Check, Send } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/blogData';

export const ContactView: React.FC = () => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [messageText, setMessageText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(AUTHOR_PROFILE.contact.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !messageText.trim()) {
      setError('Please enter your name and message before sending.');
      return;
    }
    setError('');
    setSubmitted(true);
    setSenderName('');
    setSenderContact('');
    setMessageText('');
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white border border-blue-100 p-6 sm:p-8 lg:p-10">
        <p className="text-xs font-semibold text-[#1D4ED8] mb-2">
          Get in Touch
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2942] mb-3">
          Contact {AUTHOR_PROFILE.authorName}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-2xl mb-8">
          Thank you for reading my personal blog! Whether you want to share your thoughts on my La Union narrative, talk about HUMSS topics, or just say hello, you can reach me directly below.
        </p>

        {/* Direct Contact Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          <div className="rounded-xl bg-[#F8FAFC] border border-blue-100 p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] flex items-center justify-center text-[#1D4ED8] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Mobile / SMS
                </p>
                <a
                  href={`tel:${AUTHOR_PROFILE.contact.phone}`}
                  className="font-serif text-xl font-bold text-[#0F2942] hover:text-[#1D4ED8] tabular-nums transition-colors"
                >
                  {AUTHOR_PROFILE.contact.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-white hover:bg-blue-50 border border-blue-200 rounded-lg transition-colors cursor-pointer"
            >
              {copiedPhone ? (
                <>
                  <Check className="w-4 h-4 text-[#1D4ED8]" />
                  <span>Number Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#2563EB]" />
                  <span>Copy Number</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-blue-100 p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#FEF9C3] flex items-center justify-center text-[#0F2942] shrink-0">
                <ExternalLink className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Facebook Profile
                </p>
                <p className="font-serif text-xl font-bold text-[#0F2942]">
                  Message on Facebook
                </p>
              </div>
            </div>
            <a
              href={AUTHOR_PROFILE.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors"
            >
              <span>Open Facebook Profile</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Message Form */}
        <div className="pt-8 border-t border-blue-100">
          <h2 className="font-serif text-2xl font-bold text-[#0F2942] mb-2">
            Send a Note
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Leave a quick message or feedback on my essays.
          </p>

          {submitted ? (
            <div className="rounded-xl bg-[#EFF6FF] border border-blue-200 p-6 space-y-3">
              <p className="font-serif text-lg font-bold text-[#0F2942]">
                Message received — thank you!
              </p>
              <p className="text-sm text-slate-700">
                For direct replies, feel free to text{' '}
                <span className="font-semibold tabular-nums">
                  {AUTHOR_PROFILE.contact.phone}
                </span>{' '}
                or connect via Facebook.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="w-full px-3.5 py-2.5 text-sm text-[#0F2942] bg-[#F8FAFC] border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-reply"
                    className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                  >
                    Email or Facebook (Optional)
                  </label>
                  <input
                    id="contact-reply"
                    type="text"
                    value={senderContact}
                    onChange={(e) => setSenderContact(e.target.value)}
                    placeholder="Where I can reply"
                    className="w-full px-3.5 py-2.5 text-sm text-[#0F2942] bg-[#F8FAFC] border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full px-3.5 py-2.5 text-sm text-[#0F2942] bg-[#F8FAFC] border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-700" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
