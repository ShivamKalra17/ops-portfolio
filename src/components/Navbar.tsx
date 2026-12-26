import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';

interface NavbarProps {
  onOpenCopilot: () => void;
}

const PRIMARY_NAV_LINKS = [
  { to: '/', label: 'Command' },
  { to: '/projects', label: 'Projects' },
  { to: '/infrastructure', label: 'Stack' },
  { to: '/experience', label: 'Experience' },
  { to: '/ai-lab', label: 'AI Lab' },
];

const ALL_MOBILE_LINKS = [
  { to: '/', label: 'Command Center' },
  { to: '/infrastructure', label: 'Infrastructure & Technologies' },
  { to: '/projects', label: 'Engineering Projects' },
  { to: '/experience', label: 'Professional Experience' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/ai-lab', label: 'AI Lab' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar({ onOpenCopilot }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-400/15 bg-[#050811]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          className="font-mono text-base font-semibold tracking-tight text-slate-100 transition-colors hover:text-sky-400 whitespace-nowrap shrink-0"
        >
          {PROFILE_META.brand}
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {PRIMARY_NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-sky-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-sky-400'
                    : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCopilot}
            className="hidden md:inline-flex items-center justify-center rounded-md border border-sky-400/40 bg-sky-500/15 px-4 py-2 text-xs font-medium text-sky-200 transition-colors hover:bg-sky-500/25 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            OpsCopilot
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-400/20 text-slate-200 transition-colors hover:bg-slate-800/70 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-400/15 bg-[#070c18] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {ALL_MOBILE_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-300'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 border-t border-slate-400/15 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCopilot();
              }}
              className="flex min-h-[44px] w-full items-center justify-center rounded-md border border-sky-400/40 bg-sky-500/20 px-4 text-sm font-medium text-sky-100 transition-colors hover:bg-sky-500/30 cursor-pointer"
            >
              Talk to OpsCopilot
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
