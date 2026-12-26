import { Link } from 'react-router-dom';
import { ArrowRight, SquareTerminal } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { TopologyViewport } from '../components/TopologyViewport';
import { StatusPanel } from '../components/StatusPanel';

interface CommandCenterSectionProps {
  onOpenCopilot: () => void;
}

export function CommandCenterSection({ onOpenCopilot }: CommandCenterSectionProps) {
  return (
    <section
      id="command-center"
      className="relative overflow-hidden border-b border-slate-400/10"
    >
      {/* Restrained ambient architectural backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.08),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.06),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left hero column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-5">
              <p className="font-mono text-xs text-sky-300">
                Cloud Infrastructure Command Center
              </p>

              <h1 className="max-w-xl text-balance text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08]">
                {PROFILE_META.headline}
              </h1>

              <p className="font-mono text-xs leading-relaxed text-cyan-200/90 sm:text-sm">
                {PROFILE_META.subtitle}
              </p>

              <p className="max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                {PROFILE_META.summary}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={onOpenCopilot}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-400/25 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400/50 hover:bg-slate-800/80 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <SquareTerminal className="h-4 w-4 text-sky-300" />
                  <span>Talk to OpsCopilot</span>
                </button>
              </div>

              <p className="text-xs leading-relaxed text-slate-400">
                {PROFILE_META.dataNotice}
              </p>
            </div>
          </div>

          {/* Right hero column: Interactive 2D cloud command center / 3D slot */}
          <div className="flex flex-col lg:col-span-7">
            <TopologyViewport />
          </div>
        </div>

        {/* Full-width illustrative system status panel below the hero split */}
        <div className="mt-10 border-t border-slate-400/12 pt-8">
          <StatusPanel />
        </div>
      </div>
    </section>
  );
}
