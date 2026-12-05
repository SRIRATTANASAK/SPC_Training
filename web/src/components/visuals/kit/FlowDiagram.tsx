import React from 'react';

// V12 / V17: boxes joined by arrows. HTML (not SVG text) so long Thai labels wrap; one decorative
// <svg role="img"> carries the Thai title for screen readers.
export interface FlowNode {
  title: string;
  lines?: string[];
  tone?: 'sky' | 'amber' | 'emerald' | 'rose' | 'slate';
  step?: number;
}

const TONE: Record<string, string> = {
  sky: 'border-sky-400 bg-sky-50 text-sky-950',
  amber: 'border-amber-400 bg-amber-50 text-amber-950',
  emerald: 'border-emerald-400 bg-emerald-50 text-emerald-950',
  rose: 'border-rose-400 bg-rose-50 text-rose-950',
  slate: 'border-slate-400 bg-slate-50 text-slate-900',
};

const Arrow: React.FC = () => (
  <div className="flex shrink-0 items-center justify-center text-lg font-bold text-slate-500" aria-hidden="true">
    <span className="lg:hidden">↓</span>
    <span className="hidden lg:inline">→</span>
  </div>
);

export const FlowDiagram: React.FC<{ title: string; nodes: FlowNode[]; step?: number; branches?: FlowNode[]; branchTitle?: string }> = ({
  title,
  nodes,
  step,
  branches,
  branchTitle,
}) => {
  const show = (k?: number) => step === undefined || k === undefined || step >= k;
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 300 18" className="block h-auto w-full" role="img">
        <title>{title}</title>
        <rect x="0" y="8" width="300" height="2" fill="#cbd5e1" />
      </svg>
      <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
        {nodes.map((n, i) => (
          <React.Fragment key={n.title}>
            {i > 0 && show(n.step) && <Arrow />}
            {show(n.step) && (
              <div data-flow-node={i} className={`min-w-0 flex-1 rounded-lg border-2 px-3 py-2 ${TONE[n.tone ?? 'sky']}`}>
                <div className="text-sm font-bold">{n.title}</div>
                {n.lines?.map((l) => (
                  <div key={l} className="text-xs leading-snug sm:text-sm">
                    {l}
                  </div>
                ))}
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      {branches && (
        <div className="space-y-1.5">
          {branchTitle && <div className="text-sm font-bold text-slate-800">{branchTitle}</div>}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {branches.map(
              (b, i) =>
                show(b.step) && (
                  <div key={b.title} data-flow-branch={i} className={`rounded-lg border-2 px-3 py-2 ${TONE[b.tone ?? 'slate']}`}>
                    <div className="text-sm font-bold">{b.title}</div>
                    {b.lines?.map((l) => (
                      <div key={l} className="text-xs leading-snug sm:text-sm">
                        {l}
                      </div>
                    ))}
                  </div>
                ),
            )}
          </div>
        </div>
      )}
    </div>
  );
};
