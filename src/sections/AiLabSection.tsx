import { useState } from 'react';
import { ArrowRight, Cpu } from 'lucide-react';
import { AI_LAB_EXPERIMENTS, MEDIA_ASSETS } from '../data/portfolioData';
import type { CopilotMode } from '../types/portfolio';

interface AiLabSectionProps {
  onOpenCopilotMode: (mode: CopilotMode) => void;
}

export function AiLabSection({ onOpenCopilotMode }: AiLabSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="ai-lab" className="border-b border-slate-400/10 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-mono text-xs text-violet-300">06. AI Lab</p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                Operations intelligence, built behind a clean server boundary
              </h2>
              <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                OpsCopilot runs in mock mode today using a decoupled client service calling{' '}
                <code className="font-mono text-xs text-slate-200">POST /api/opscopilot</code>.
                When ready, connect the Gemini API strictly on the Node.js backend so secrets
                never enter the browser.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenCopilotMode('portfolio')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-500/15 px-4 py-2 text-xs font-medium text-sky-200 transition-colors hover:bg-sky-500/25 whitespace-nowrap cursor-pointer"
              >
                <span>Launch Portfolio Intelligence</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenCopilotMode('troubleshooter')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-violet-400/35 bg-violet-500/15 px-4 py-2 text-xs font-medium text-violet-200 transition-colors hover:bg-violet-500/25 whitespace-nowrap cursor-pointer"
              >
                <span>Launch Troubleshooter</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="ops-glass overflow-hidden rounded-xl lg:col-span-7">
            <div className="relative h-64 w-full lg:h-full lg:min-h-[280px] bg-[#070b16]">
              {!imgFailed ? (
                <img
                  src={MEDIA_ASSETS.aiLabNeuralOps}
                  alt="Anodized aluminum compute blades flanking a dark quartz optical core"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center ops-grid-surface">
                  <Cpu className="h-10 w-10 text-violet-300/60" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050811]/85 via-[#050811]/20 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-300">
                <span>Server-side AI adapter architecture</span>
                <span className="text-violet-300">API keys isolated in server.ts</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {AI_LAB_EXPERIMENTS.map((experiment) => (
            <article
              key={experiment.id}
              className="ops-glass flex flex-col justify-between gap-5 rounded-xl p-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-slate-400">{experiment.index}</span>
                  <span
                    className={
                      experiment.stage === 'Mock Prototype'
                        ? 'text-cyan-300'
                        : 'text-violet-300'
                    }
                  >
                    {experiment.stage}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-slate-100">{experiment.title}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{experiment.summary}</p>

                <ul className="space-y-1.5 border-t border-slate-400/12 pt-3 text-xs text-slate-300">
                  {experiment.capabilities.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-slate-400/12 pt-3">
                <p className="font-mono text-[11px] text-slate-500 break-all">
                  {experiment.backendContract}
                </p>

                {experiment.interactiveActionLabel && experiment.targetMode && (
                  <button
                    type="button"
                    onClick={() => onOpenCopilotMode(experiment.targetMode!)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 transition-colors hover:text-sky-200 cursor-pointer"
                  >
                    <span>{experiment.interactiveActionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
