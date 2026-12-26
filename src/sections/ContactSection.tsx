import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { submitContactInquiry } from '../services/contactService';
import type { ContactResponsePayload } from '../types/portfolio';

const TOPICS = [
  'DevOps / Platform Engineering Role',
  'Cloud Architecture Consultation',
  'Open-Source Collaboration',
  'General Inquiry',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ContactResponsePayload | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await submitContactInquiry({ name, email, topic, message });
      setReceipt(response);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-2.5">
              <p className="font-mono text-xs text-sky-300">07. Contact</p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                Connect for infrastructure & engineering discussions
              </h2>
              <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                The form validates against the Express backend route{' '}
                <code className="font-mono text-xs text-slate-200">POST /api/contact</code>.
                Replace the placeholder channels below with your real links before publishing.
              </p>
            </div>

            <dl className="divide-y divide-slate-400/12 border-y border-slate-400/12 text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="flex items-center gap-2 text-slate-400">
                  <Mail className="h-4 w-4 text-sky-400" />
                  <span>Email</span>
                </dt>
                <dd className="font-mono text-xs text-slate-200">
                  {PROFILE_META.contactEmailPlaceholder}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-400">GitHub</dt>
                <dd className="font-mono text-xs text-slate-200">
                  {PROFILE_META.githubPlaceholder}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-400">LinkedIn</dt>
                <dd className="font-mono text-xs text-slate-200">
                  {PROFILE_META.linkedinPlaceholder}
                </dd>
              </div>
            </dl>
          </div>

          <div className="ops-glass rounded-xl p-6 sm:p-8 lg:col-span-7">
            {receipt ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-cyan-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <h3 className="text-base font-semibold text-slate-100">
                    Inquiry validated by local backend
                  </h3>
                </div>
                <p className="font-mono text-xs text-slate-300">
                  Reference: {receipt.referenceId} · Topic: {receipt.receivedTopic}
                </p>
                <p className="text-sm leading-relaxed text-slate-400">{receipt.note}</p>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-400/25 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="h-11 w-full rounded-lg border border-slate-400/20 bg-slate-950/85 px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="h-11 w-full rounded-lg border border-slate-400/20 bg-slate-950/85 px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-300">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-400/20 bg-slate-950/85 px-3.5 text-sm text-slate-100 focus:border-sky-400/60 focus:outline-none"
                  >
                    {TOPICS.map((item) => (
                      <option key={item} value={item} className="bg-slate-950 text-slate-100">
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share context about the role, architecture topic, or project..."
                    className="w-full rounded-lg border border-slate-400/20 bg-slate-950/85 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-300">
                    {error}
                  </p>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-slate-500">
                    Demo validation endpoint · External email delivery not yet wired.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Validating…' : 'Send inquiry'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
