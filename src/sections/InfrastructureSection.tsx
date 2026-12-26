import { useState } from 'react';
import { TECH_DOMAINS } from '../data/portfolioData';

const ACCENT_HEADING: Record<'blue' | 'cyan' | 'violet', string> = {
  blue: 'text-blue-300',
  cyan: 'text-cyan-300',
  violet: 'text-violet-300',
};

interface InfrastructureSectionProps {
  compact?: boolean;
}

export function InfrastructureSection({ compact = false }: InfrastructureSectionProps) {
  const [activeDomainId, setActiveDomainId] = useState<string>('all');

  const visibleDomains =
    activeDomainId === 'all'
      ? TECH_DOMAINS
      : TECH_DOMAINS.filter((domain) => domain.id === activeDomainId);

  return (
    <section
      id="infrastructure"
      className={`border-b border-slate-400/10 ${compact ? 'py-16 lg:py-20' : 'py-14 lg:py-20'}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs text-cyan-300">02. Infrastructure & Technologies</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Core platform domains and automation stack
            </h2>
            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              Organized by operational layer — from cloud networking and container orchestration
              to supply-chain security, observability, and backend-isolated AI workflows.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technology domains"
            className="flex flex-wrap gap-1.5 rounded-lg border border-slate-400/15 bg-slate-950/70 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDomainId === 'all'}
              onClick={() => setActiveDomainId('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeDomainId === 'all'
                  ? 'bg-sky-500/20 text-sky-200'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All domains
            </button>
            {TECH_DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={activeDomainId === domain.id}
                onClick={() => setActiveDomainId(domain.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeDomainId === domain.id
                    ? 'bg-sky-500/20 text-sky-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {domain.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleDomains.map((domain) => (
            <article
              key={domain.id}
              className="ops-glass flex flex-col rounded-xl p-6 transition-colors hover:border-slate-400/25"
            >
              <div className="space-y-2 border-b border-slate-400/12 pb-4">
                <h3 className={`text-base font-semibold ${ACCENT_HEADING[domain.accent]}`}>
                  {domain.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-400">{domain.summary}</p>
              </div>

              <dl className="mt-4 space-y-3">
                {domain.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-start justify-between gap-4 border-b border-slate-400/8 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <dt className="text-sm font-medium text-slate-100">{item.name}</dt>
                      <dd className="text-xs text-slate-400">{item.focus}</dd>
                    </div>
                    <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap shrink-0">
                      {item.usage}
                    </span>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
