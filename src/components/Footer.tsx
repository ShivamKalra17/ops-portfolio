import { Link } from 'react-router-dom';
import { PROFILE_META } from '../data/portfolioData';

interface FooterProps {
  onOpenCopilot: () => void;
}

const FOOTER_SECTIONS = [
  { to: '/', label: 'Command Center' },
  { to: '/infrastructure', label: 'Infrastructure' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/ai-lab', label: 'AI Lab' },
  { to: '/contact', label: 'Contact' },
];

export function Footer({ onOpenCopilot }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-400/15 bg-[#04070e]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <Link
              to="/"
              className="inline-block font-mono text-base font-semibold tracking-tight text-slate-100 hover:text-sky-400 transition-colors"
            >
              {PROFILE_META.brand}
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Modular Cloud Infrastructure Command Center and DevOps portfolio architecture.
              System status panels use illustrative sample data; employment and certification
              sections are editable templates.
            </p>
          </div>

          <div className="md:col-span-5">
            <h2 className="text-xs font-medium text-slate-300">Sections</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {FOOTER_SECTIONS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 transition-colors hover:text-sky-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-medium text-slate-300">Assistant</h2>
            <button
              type="button"
              onClick={onOpenCopilot}
              className="inline-flex items-center rounded-md border border-slate-400/20 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-sky-200 whitespace-nowrap cursor-pointer"
            >
              Open OpsCopilot
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-400/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{year} OPS//PORTFOLIO · Modular React, TypeScript & Express architecture.</p>
          <p>OpsCopilot runs in mock mode until connected to a server-side Gemini endpoint.</p>
        </div>
      </div>
    </footer>
  );
}
