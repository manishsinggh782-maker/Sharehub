'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please include a brief message (at least 10 characters).');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-3 dark:border-emerald-900 dark:bg-emerald-950/30">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold">
          <CheckCircle2 className="h-5 w-5" />
          <span>Message Prepared</span>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          Thank you, {name}. Because ShareTara operates without remote user databases, you can also send your inquiry directly to{' '}
          <a href="mailto:support@pdftara.com" className="font-semibold text-indigo-600 underline dark:text-indigo-400">
            support@pdftara.com
          </a>{' '}
          or click below to open your email client with this message pre-filled.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={`mailto:support@pdftara.com?subject=${encodeURIComponent(`[ShareTara] ${topic}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Open in Email App
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage('');
            }}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-[#131622] dark:text-slate-200"
          >
            Write Another Note
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#131622]"
    >
      {error && (
        <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
          {error}
        </p>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Your Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Taylor"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Email Address</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
          />
        </label>
      </div>

      <label className="block space-y-1 text-xs">
        <span className="font-semibold text-slate-700 dark:text-slate-300">Topic</span>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
        >
          <option value="General Feedback">General Feedback</option>
          <option value="Template or Holiday Request">Template or Holiday Request</option>
          <option value="Bug Report">Bug Report</option>
          <option value="Accessibility Support">Accessibility Support</option>
          <option value="Copyright / Legal">Copyright / Legal</option>
        </select>
      </label>

      <label className="block space-y-1 text-xs">
        <span className="font-semibold text-slate-700 dark:text-slate-300">Message</span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can improve ShareTara..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-[#0b0d14]"
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        <Send className="h-4 w-4" />
        Send Inquiry
      </button>
    </form>
  );
}
