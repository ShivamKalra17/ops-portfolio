import { useEffect } from 'react';
import { Check, GitBranch, X } from 'lucide-react';
import type { ProjectBlueprint } from '../types/portfolio';

interface ProjectDetailModalProps {
  project: ProjectBlueprint | null;
  onClose: () => void;
  onAskCopilot: (prompt: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onAskCopilot,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="ops-glass ops-scrollbar max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-400/20 bg-[#080e1c] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-400/15 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <span>{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.domain}</span>
              <span aria-hidden="true">·</span>
              <span className="text-sky-300">{project.statusLabel}</span>
            </div>
            <h2
              id="project-modal-title"
              className="text-xl font-semibold tracking-tight text-slate-100"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-400/20 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-6">
          <p className="text-sm leading-relaxed text-slate-300">{project.summary}</p>

          <div>
            <h3 className="text-xs font-medium text-slate-400">Architecture Stack</h3>
            <p className="mt-1.5 font-mono text-xs text-sky-200">
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-medium text-slate-400">Key Design Decisions</h3>
            <ul className="space-y-2">
              {project.architecturePoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 text-cyan-400 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-medium text-slate-400">Reference Deliverables</h3>
            <ul className="space-y-1.5 text-sm text-slate-300">
              {project.deliverables.map((item) => (
                <li key={item} className="border-b border-slate-400/10 pb-1.5 last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-2.5 rounded-lg border border-slate-400/15 bg-slate-950/60 p-3.5 text-xs text-slate-300">
            <GitBranch className="mt-0.5 h-4 w-4 text-slate-400 shrink-0" />
            <span>{project.repositoryNote}</span>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-400/15 pt-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onAskCopilot(`Walk through the architecture of ${project.title}.`);
              }}
              className="rounded-md border border-sky-400/40 bg-sky-500/15 px-4 py-2 text-xs font-medium text-sky-200 transition-colors hover:bg-sky-500/25 whitespace-nowrap cursor-pointer"
            >
              Ask OpsCopilot
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-400/20 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white whitespace-nowrap cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
