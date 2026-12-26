import { Award } from 'lucide-react';
import { CERTIFICATION_SLOTS } from '../data/portfolioData';

export function CertificationsSection() {
  return (
    <section id="certifications" className="border-b border-slate-400/10 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs text-violet-300">05. Certifications</p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Credential verification template
          </h2>
          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
            Reserved slots for verified cloud, Kubernetes, IaC, and security credentials. No
            earned certifications or credential IDs are claimed until you supply them.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATION_SLOTS.map((cert) => (
            <article
              key={cert.id}
              className="ops-glass flex flex-col justify-between gap-5 rounded-xl p-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Award className="h-4 w-4 text-violet-300 shrink-0" />
                  <span className="font-mono text-[11px] text-slate-400">{cert.status}</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-slate-100">{cert.title}</h3>
                  <p className="text-xs text-slate-400">{cert.issuer}</p>
                </div>

                <p className="text-xs leading-relaxed text-slate-300">{cert.focusSummary}</p>
              </div>

              <div className="space-y-1 border-t border-slate-400/12 pt-3 text-[11px] font-mono">
                <p className="text-cyan-300/90">{cert.track}</p>
                <p className="text-slate-500">{cert.verificationPlaceholder}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
