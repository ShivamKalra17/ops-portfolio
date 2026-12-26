import { ILLUSTRATIVE_STATUS_METRICS } from '../data/portfolioData';

const BAR_COLOR: Record<'nominal' | 'info' | 'violet', string> = {
  nominal: 'bg-cyan-400/60',
  info: 'bg-blue-400/60',
  violet: 'bg-violet-400/60',
};

const LABEL_COLOR: Record<'nominal' | 'info' | 'violet', string> = {
  nominal: 'text-cyan-300',
  info: 'text-sky-300',
  violet: 'text-violet-300',
};

export function StatusPanel() {
  return (
    <section aria-label="Illustrative system status preview" className="space-y-3">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xs font-medium text-slate-300">
          Reference Telemetry Preview
        </h2>
        <p className="font-mono text-[11px] text-slate-400">
          Illustrative sample data — simulated values, not live production metrics
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ILLUSTRATIVE_STATUS_METRICS.map((metric) => (
          <div
            key={metric.id}
            className="ops-glass flex flex-col justify-between gap-4 rounded-xl p-4"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-400">{metric.label}</span>
              </div>
              <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                <span className="text-2xl font-semibold tracking-tight text-slate-100">
                  {metric.value}
                </span>
                <span className="text-xs text-slate-400">{metric.unit}</span>
              </div>
              <p className={`font-mono text-[11px] ${LABEL_COLOR[metric.statusTone]}`}>
                {metric.statusLabel}
              </p>
            </div>

            <div className="space-y-2">
              <div
                aria-hidden="true"
                className="flex h-7 items-end gap-1"
              >
                {metric.barValues.map((val, idx) => (
                  <span
                    key={`${metric.id}-bar-${idx}`}
                    style={{ height: `${Math.max(18, val)}%` }}
                    className={`flex-1 rounded-[2px] ${BAR_COLOR[metric.statusTone]}`}
                  />
                ))}
              </div>
              <p className="text-[11px] leading-snug text-slate-400">{metric.note}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
