import { EXPERIENCE_SLOTS } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-slate-400/10 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs text-cyan-300">04. Professional Experience</p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Structured career timeline template
          </h2>
          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
            No employers, dates, or achievements have been fabricated. Populate these entries in{' '}
            <code className="font-mono text-xs text-slate-200">src/data/portfolioData.ts</code>{' '}
            with your verified engineering history.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-400/15 border-y border-slate-400/15">
          {EXPERIENCE_SLOTS.map((slot) => (
            <article
              key={slot.id}
              className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-8"
            >
              <div className="space-y-1.5 lg:col-span-4">
                <p className="font-mono text-xs text-slate-400">
                  Slot {slot.index} · Editable template
                </p>
                <p className="font-mono text-sm text-slate-200">{slot.periodPlaceholder}</p>
                <p className="text-xs text-slate-400">{slot.locationPlaceholder}</p>
              </div>

              <div className="space-y-4 lg:col-span-8">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-slate-100">
                    {slot.rolePlaceholder}
                  </h3>
                  <p className="text-sm font-medium text-sky-300">
                    {slot.organizationPlaceholder}
                  </p>
                  <p className="pt-1 font-mono text-xs text-slate-400">
                    {slot.focusAreas.join(' · ')}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">{slot.guidance}</p>

                <dl className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                  {slot.templateFields.map((field) => (
                    <div
                      key={field.label}
                      className="rounded-lg border border-slate-400/12 bg-[#080e1c]/70 p-3.5"
                    >
                      <dt className="font-mono text-[11px] text-slate-400">{field.label}</dt>
                      <dd className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
