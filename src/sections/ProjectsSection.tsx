import { useState } from 'react';
import { ArrowUpRight, GitBranch, Lock, Package, Play, ShieldCheck } from 'lucide-react';
import { PROJECT_BLUEPRINTS } from '../data/portfolioData';
import type { ProjectBlueprint } from '../types/portfolio';
import { ProjectDetailModal } from '../components/ProjectDetailModal';

interface ProjectsSectionProps {
  onAskCopilot: (prompt: string) => void;
}

function PipelineSchematic() {
  const stages = [
    { label: 'Commit', icon: GitBranch },
    { label: 'Build', icon: Package },
    { label: 'Scan', icon: ShieldCheck },
    { label: 'OIDC', icon: Lock },
    { label: 'Rollout', icon: Play },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-center bg-[#060b16] ops-grid-surface px-5 py-6">
      <div className="flex items-center justify-between gap-2">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          return (
            <div key={stage.label} className="flex flex-1 items-center gap-2 last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/30 bg-[#0b152a] text-sky-300">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="font-mono text-[10px] text-slate-300">{stage.label}</span>
              </div>
              {idx < stages.length - 1 && (
                <div className="mb-4 h-[1px] flex-1 bg-sky-400/35" aria-hidden="true" />
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-5 text-center font-mono text-[11px] text-slate-400">
        Immutable artifact promotion with policy gates
      </p>
    </div>
  );
}

function ProjectCardMedia({ project }: { project: ProjectBlueprint }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.schematicType === 'pipeline' || !project.imageUrl || imgFailed) {
    return <PipelineSchematic />;
  }

  return (
    <img
      src={project.imageUrl}
      alt={project.title}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
    />
  );
}

export function ProjectsSection({ onAskCopilot }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectBlueprint | null>(null);

  return (
    <section id="projects" className="border-b border-slate-400/10 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs text-sky-300">03. Engineering Projects</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Reference architecture blueprints
            </h2>
            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              Representative cloud infrastructure templates designed for clarity and extensibility.
              Replace each blueprint slot with your own repositories and verified architecture notes.
            </p>
          </div>
          <p className="font-mono text-xs text-slate-500">
            Select a card to inspect architecture
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECT_BLUEPRINTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group ops-glass flex flex-col overflow-hidden rounded-xl text-left transition-colors hover:border-sky-400/40 cursor-pointer"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-400/15 bg-[#060a14]">
                <ProjectCardMedia project={project} />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                      <span>{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.domain}</span>
                    </div>
                    <span className="font-mono text-[11px] text-sky-300 whitespace-nowrap">
                      {project.statusLabel}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-slate-100 group-hover:text-sky-200 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-400">{project.summary}</p>
                </div>

                <div className="flex items-end justify-between gap-4 border-t border-slate-400/12 pt-4">
                  <p className="font-mono text-[11px] text-slate-300 leading-relaxed">
                    {project.stack.join(' · ')}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-sky-300 whitespace-nowrap shrink-0">
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onAskCopilot={onAskCopilot}
      />
    </section>
  );
}
