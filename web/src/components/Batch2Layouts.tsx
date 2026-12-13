import React from 'react';
import type { ScreenItem } from '../lib/types';
import { uiT } from '../lib/uiI18n';
import { InlineMarkdown, MarkdownContent } from './MarkdownContent';
import { AssetViewer } from './visuals/AssetViewer';
import { AstM4006BilateralUnilateral, AstM4010SigmaWithinVsOverall } from './visuals/Module4Visuals';
import { CpVsCpkPlayground, VopInsideVocExplorer } from './interactives/Module4Simulators';

/* REVIEW-2026-12-06 · BATCH 2 — page layouts for 17 screens (M3L4-S07/S08, M4L1-S02..S04, M4L2-S01/S02/S04,
   M4L3-S01..S04/S06/S07, M4L4-S01/S02/S04). Text always comes from the screen's own markdown; only the arrangement changes. */

export const BATCH2_LAYOUT_SCREENS = new Set([
  'M3L4-S07',
  'M3L4-S08',
  'M4L1-S02',
  'M4L1-S03',
  'M4L1-S04',
  'M4L2-S01',
  'M4L2-S02',
  'M4L2-S04',
  'M4L3-S01',
  'M4L3-S02',
  'M4L3-S03',
  'M4L3-S04',
  'M4L3-S06',
  'M4L3-S07',
  'M4L4-S01',
  'M4L4-S02',
  'M4L4-S04',
]);

/* ---------- markdown helpers ---------- */
interface Bullet {
  label: string;
  body: string;
  children: string[];
}
export const parseBullets = (md: string): Bullet[] => {
  const out: Bullet[] = [];
  for (const raw of md.split('\n')) {
    const child = raw.match(/^\s+-\s+(.*)$/);
    const numbered = raw.match(/^\s+(\d+\.\s+.*)$/);
    if ((child || numbered) && out.length) {
      out[out.length - 1].children.push(child ? child[1] : numbered![1]);
      continue;
    }
    const top = raw.match(/^-\s+(.*)$/);
    if (!top) continue;
    const m = top[1].match(/^\*\*(.+?):\*\*\s*(.*)$/);
    out.push(m ? { label: m[1], body: m[2], children: [] } : { label: '', body: top[1], children: [] });
  }
  return out;
};
/** split on `sep` outside backticks, $math$, () and [] */
export const splitTop = (s: string, sep: string): string[] => {
  const parts: string[] = [];
  let depth = 0;
  let tick = false;
  let math = false;
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '`') tick = !tick;
    else if (c === '$' && !tick) math = !math;
    else if (!tick && !math) {
      if (c === '(' || c === '[') depth++;
      else if (c === ')' || c === ']') depth = Math.max(0, depth - 1);
    }
    if (!tick && !math && depth === 0 && s.startsWith(sep, i)) {
      parts.push(cur);
      cur = '';
      i += sep.length - 1;
      continue;
    }
    cur += c;
  }
  parts.push(cur);
  return parts.map((p) => p.trim()).filter(Boolean);
};
const StepContext = React.createContext<number | undefined>(undefined);
const Md: React.FC<{ text: string; className?: string }> = ({ text, className }) => <InlineMarkdown text={text} className={className} />;
const Asset: React.FC<{ screen: ScreenItem; ids?: string[]; className?: string }> = ({ screen, ids, className = '' }) => {
  const step = React.useContext(StepContext);
  return (
    <div className={`min-w-0 ${className}`}>
      <AssetViewer assetIds={ids ?? screen.assetIds} screenId={screen.screenId} step={step} />
    </div>
  );
};
const displayBlock = (md: string) => {
  const m = md.match(/\$\$[\s\S]*?\$\$/);
  return m ? m[0] : '';
};
const Callout: React.FC<{ tone: 'sky' | 'amber' | 'rose' | 'emerald' | 'slate'; label?: string; children: React.ReactNode }> = ({ tone, label, children }) => {
  const t = {
    sky: 'border-sky-300 bg-sky-50 text-sky-950',
    amber: 'border-amber-400 bg-amber-50 text-amber-950',
    rose: 'border-rose-300 bg-rose-50 text-rose-950',
    emerald: 'border-emerald-300 bg-emerald-50 text-emerald-950',
    slate: 'border-slate-300 bg-slate-50 text-slate-900',
  }[tone];
  return (
    <div className={`rounded-xl border-2 px-3 py-2.5 text-sm leading-relaxed sm:px-4 ${t}`}>
      {label && <div className="mb-0.5 text-xs font-extrabold uppercase tracking-wide opacity-80 sm:text-sm">{label}</div>}
      {children}
    </div>
  );
};

/* ---------- #9 M3L4-S07 ---------- */
const WorkshopSolution: React.FC<{ screen: ScreenItem; md: string }> = ({ screen, md }) => {
  const items = parseBullets(md);
  const steps = items.filter((b) => b.label);
  const note = items.find((b) => !b.label);
  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
      <Asset screen={screen} className="lg:col-span-5" />
      <div className="min-w-0 space-y-2.5 lg:col-span-7" data-steps>
        {steps.map((b, i) => {
          const [stats, ...verdicts] = splitTop(b.body, ' → ');
          const chips = splitTop(stats, ', ');
          const last = i === steps.length - 1;
          return (
            <section
              key={b.label}
              data-step={i + 1}
              className={`rounded-xl border-2 p-3 ${last ? 'border-emerald-400 bg-emerald-50/60' : 'border-slate-200 bg-white'}`}
            >
              <div className="mb-1.5 flex items-center gap-2">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-slate-900 ${last ? 'bg-emerald-600' : 'bg-sky-700'}`}>{i + 1}</span>
                <h4 className="text-sm font-extrabold text-slate-900"><Md text={b.label} /></h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {chips.map((c) => (
                  <span key={c} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs leading-relaxed text-slate-800 sm:text-sm">
                    <Md text={c} />
                  </span>
                ))}
              </div>
              {verdicts.map((v) => (
                <p key={v} className={`mt-1.5 rounded-md px-2 py-1 text-xs leading-relaxed sm:text-sm ${last ? 'bg-emerald-100 text-emerald-950' : 'bg-sky-50 text-sky-950'}`}>
                  <span aria-hidden="true">→ </span>
                  <Md text={v} />
                </p>
              ))}
            </section>
          );
        })}
        {note && (
          <p className="px-1 text-xs text-slate-600 sm:text-sm">
            <Md text={note.body} />
          </p>
        )}
      </div>
    </div>
  );
};

/* ---------- #10 M3L4-S08 ---------- */
const BridgeSummary: React.FC<{ screen: ScreenItem; md: string }> = ({ screen, md }) => {
  const b = parseBullets(md)[0];
  const m = b?.body.match(/^(.*?)`([^`]+)`\s*(.*)$/);
  const flow = m ? m[2].split('→').map((x) => x.trim()) : [];
  return (
    <div className="mx-auto w-full max-w-6xl space-y-3">
      <Asset screen={screen} />
      {m && (
        <section className="rounded-xl border-2 border-slate-200 bg-slate-50 p-3 sm:p-4" aria-label={uiT('แถว Workflow ทบทวน')} data-workflow>
          <div className="mb-2 text-sm font-extrabold text-slate-900">{m[1].replace(/\s*$/, '')}</div>
          <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">
            {flow.map((f, i) => (
              <React.Fragment key={f}>
                {i > 0 && <li aria-hidden="true" className="flex items-center justify-center text-lg font-bold text-slate-500"><span className="md:hidden">↓</span><span className="hidden md:inline">→</span></li>}
                <li className={`flex-1 rounded-lg border-2 px-3 py-2 text-center text-xs font-bold sm:text-sm ${i === flow.length - 1 ? 'border-amber-400 bg-amber-50 text-amber-950' : 'border-sky-300 bg-white text-sky-950'}`}>
                  {f}
                </li>
              </React.Fragment>
            ))}
          </ol>
          <p className="mt-2 rounded-lg border-2 border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-950">
            <Md text={m[3]} />
          </p>
        </section>
      )}
    </div>
  );
};

/* ---------- #11/#12 M4L1-S02, M4L1-S03 ---------- */
const VoiceDefinition: React.FC<{ screen: ScreenItem; md: string; tone: 'sky' | 'rose' }> = ({ screen, md, tone }) => {
  const rows = parseBullets(md);
  const border = tone === 'sky' ? 'border-sky-300' : 'border-rose-300';
  const chip = tone === 'sky' ? 'bg-sky-700' : 'bg-rose-700';
  return (
    <div className="mx-auto w-full max-w-4xl space-y-3">
      <Asset screen={screen} className="mx-auto w-full max-w-2xl" />
      <div className={`divide-y divide-slate-200 overflow-hidden rounded-xl border-2 bg-white ${border}`} data-definition-rows>
        {rows.map((r, i) => {
          const rule = r.label.includes('กฎเหล็ก') || r.label.includes('Golden Rule');
          return (
            <div key={r.label} data-row={i} className={`grid grid-cols-1 gap-1 px-3 py-2.5 sm:grid-cols-[11rem_1fr] sm:gap-3 sm:px-4 ${rule ? 'bg-amber-50' : ''}`}>
              <div>
                <span className={`inline-block rounded-md px-2 py-0.5 text-xs font-extrabold text-slate-900 sm:text-sm ${rule ? 'bg-amber-600' : chip}`}>
                  <Md text={r.label} />
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-800">
                <Md text={r.body} />
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- #13 M4L1-S04 ---------- */
const QUADRANT_EXTRA = [
  { name: 'Stable + Capable (เป้าหมาย)', tip: 'นิ่งและเข้าสเปก — คุมด้วย SPC ปกติ' },
  { name: 'Stable + Incapable', tip: 'นิ่งแต่สเปกแคบกว่า 6σ — ต้องลด Variation หรือปรับ Center' },
  { name: 'Unstable + Capable', tip: 'ยังเข้าสเปกแต่แกว่งไม่นิ่ง — ต้องกำจัด Special Cause ก่อน' },
  { name: 'Unstable + Incapable (วิกฤต)', tip: 'ทั้งไม่นิ่งและหลุดสเปก — หยุดและ Containment ทันที' },
];
const QUAD_TONE = ['border-emerald-400 bg-emerald-50', 'border-amber-400 bg-amber-50', 'border-orange-400 bg-orange-50', 'border-rose-400 bg-rose-50'];
const QuadrantMatrix: React.FC<{ md: string }> = ({ md }) => {
  const rows = md
    .split('\n')
    .filter((l) => l.trim().startsWith('|'))
    .map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()))
    .filter((r) => !r.every((c) => /^-+$/.test(c)));
  const [head, ...body] = rows;
  if (!head || body.length < 2) return <MarkdownContent markdown={md} />;
  // quadrant order: [row0 stable, row0 unstable, row1 stable, row1 unstable] → numbers 1,3,2,4
  const num = [[0, 2], [1, 3]];
  return (
    <div className="mx-auto w-full max-w-5xl" data-matrix>
      <div className="grid grid-cols-[2.2rem_1fr_1fr] gap-2 sm:grid-cols-[3rem_1fr_1fr]">
        <div />
        {[head[1], head[2]].map((h) => (
          <div key={h} className="rounded-lg bg-white px-2 py-1.5 text-center text-xs font-bold text-slate-900 sm:text-sm">{h}</div>
        ))}
        {body.slice(0, 2).map((r, ri) => (
          <React.Fragment key={r[0]}>
            <div className="flex items-center justify-center rounded-lg bg-white px-1 py-2 text-xs font-bold text-slate-900 sm:text-sm [writing-mode:vertical-rl] rotate-180">
              {r[0].replace(/\*\*/g, '')}
            </div>
            {[r[1], r[2]].map((cell, ci) => {
              const q = num[ri][ci];
              const m = cell.match(/^\*\*(.+?):\*\*\s*(.*)$/);
              return (
                <section key={ci} data-quadrant={q + 1} className={`min-w-0 rounded-xl border-2 p-3 ${QUAD_TONE[q]}`}>
                  <div className="text-xs font-extrabold text-slate-700 sm:text-sm">{uiT(QUADRANT_EXTRA[q].name)}</div>
                  <div className="mt-0.5 text-sm font-extrabold text-slate-900 sm:text-base"><Md text={m ? m[1] : cell} /></div>
                  {m && <p className="mt-1 text-xs leading-relaxed text-slate-800 sm:text-sm"><Md text={m[2]} /></p>}
                  <p className="mt-1.5 rounded-md bg-white/70 px-2 py-1 text-xs text-slate-700 sm:text-sm">{uiT(QUADRANT_EXTRA[q].tip)}</p>
                </section>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <p className="mt-2 text-center text-xs font-semibold text-slate-600">{uiT('VOP vs VOC 4-Quadrant Matrix: สถานะเสถียร × ความสามารถ')}</p>
    </div>
  );
};

/* ---------- #14 M4L2-S01 ---------- */
const SpecAnatomy: React.FC<{ screen: ScreenItem; md: string }> = ({ screen, md }) => {
  const rows = parseBullets(md);
  const spec = rows.filter((r) => !/Taguchi/.test(r.label));
  const taguchi = rows.find((r) => /Taguchi/.test(r.label));
  return (
    <div className="mx-auto w-full max-w-5xl space-y-3">
      <Asset screen={screen} />
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3" data-spec-cards>
        {spec.map((r, i) => (
          <section key={r.label} className={`rounded-xl border-2 bg-white p-3 ${['border-sky-400', 'border-rose-400', 'border-rose-400'][i] ?? 'border-slate-300'}`}>
            <div className="text-sm font-extrabold text-slate-900"><Md text={r.label} /></div>
            <p className="mt-1 text-sm text-slate-700"><Md text={r.body} /></p>
          </section>
        ))}
      </div>
      {taguchi && (
        <Callout tone="amber" label={taguchi.label}>
          <Md text={taguchi.body} />
        </Callout>
      )}
    </div>
  );
};

/* ---------- #15 M4L2-S02 ---------- */
const SpecSides: React.FC<{ md: string }> = ({ md }) => {
  const items = parseBullets(md);
  const notes = [0, 1, 2].map((i) =>
    items[i]?.children?.length ? (
      <ul key={i} className="mt-1 list-disc space-y-1 pl-4" data-spec-note={i}>
        {items[i].children.map((c, j) => (
          <li key={j}>
            <Md text={c} />
          </li>
        ))}
      </ul>
    ) : null,
  );
  return (
    <div className="mx-auto w-full max-w-6xl space-y-2">
      <AstM4006BilateralUnilateral notes={notes} />
    </div>
  );
};

/* ---------- #17 M4L2-S04, #23 M4L3-S07 (one page: text + live graph) ---------- */
const LabPage: React.FC<{ md: string; children: React.ReactNode }> = ({ md, children }) => (
  <div className="mx-auto w-full max-w-6xl space-y-3">
    {md && (
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm [&_p]:!mb-0">
        <MarkdownContent markdown={md} />
      </div>
    )}
    {children}
  </div>
);

/* ---------- #18 M4L3-S01 ---------- */
const CpPage: React.FC<{ screen: ScreenItem; md: string }> = ({ screen, md }) => {
  const rows = parseBullets(md);
  const tones: ('sky' | 'rose')[] = ['sky', 'rose'];
  return (
    <div className="mx-auto w-full max-w-5xl space-y-3">
      <Asset screen={screen} className="mx-auto w-full max-w-3xl" />
      <div className="rounded-xl border-2 border-indigo-300 bg-indigo-50/60 px-3 py-2 text-center [&_.katex-display]:my-1">
        <MarkdownContent markdown={displayBlock(md)} />
      </div>
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
        {rows.map((r, i) => (
          <Callout key={r.label} tone={tones[i] ?? 'slate'} label={r.label}>
            <Md text={r.body} />
          </Callout>
        ))}
      </div>
    </div>
  );
};

/* ---------- #19 M4L3-S02 ---------- */
const CpkPage: React.FC<{ screen: ScreenItem; md: string }> = ({ screen, md }) => {
  const [first, second] = screen.assetIds ?? [];
  const head = md.match(/^###\s+(.*)$/m)?.[1];
  const quote = md.split('\n').filter((l) => l.startsWith('>')).map((l) => l.replace(/^>\s?/, '')).join(' ');
  return (
    <div className="mx-auto w-full max-w-5xl space-y-3">
      <Asset screen={screen} ids={[first]} className="mx-auto w-full max-w-3xl" />
      {(head || quote) && (
        <Callout tone="amber" label={head ? undefined : uiT('หมายเหตุ')}>
          {head && <div className="text-base font-extrabold"><Md text={head} /></div>}
          {quote && <p className="mt-0.5"><Md text={quote} /></p>}
        </Callout>
      )}
      {second && <Asset screen={screen} ids={[second]} />}
    </div>
  );
};

/* ---------- #20 M4L3-S03 ---------- */
const SigmaPage: React.FC<{ md: string }> = ({ md }) => {
  const rows = parseBullets(md);
  const notes: [React.ReactNode, React.ReactNode] = [
    <p key="w"><Md text={rows[0]?.label ?? ''} />: <Md text={rows[0]?.body ?? ''} /></p>,
    <p key="o"><Md text={rows[1]?.label ?? ''} />: <Md text={rows[1]?.body ?? ''} /></p>,
  ];
  return (
    <div className="mx-auto w-full max-w-6xl space-y-3">
      <div className="rounded-xl border-2 border-indigo-300 bg-indigo-50/60 px-3 py-2 text-center [&_.katex-display]:my-1 [&_.katex-display]:overflow-x-auto">
        <MarkdownContent markdown={displayBlock(md)} />
      </div>
      <AstM4010SigmaWithinVsOverall notes={notes} />
      <p className="text-center text-xs font-semibold text-slate-600">{uiT('เปรียบเทียบ σ̂_within (R̄/d₂) กับ s_overall (SD รวมทุกจุด)')}</p>
    </div>
  );
};

/* ---------- #21 M4L3-S04 ---------- */
const PpPage: React.FC<{ screen: ScreenItem; md: string }> = ({ screen, md }) => {
  const quotes = md.split('\n').filter((l) => l.startsWith('>')).map((l) => l.replace(/^>\s?/, ''));
  const note = quotes.filter((q) => !q.includes('ข้อกำหนดของโรงงาน'));
  return (
    <div className="mx-auto w-full max-w-6xl space-y-3">
      <Asset screen={screen} />
      {note.map((q) => (
        <p key={q} className="px-1 text-center text-xs text-slate-600 sm:text-sm"><Md text={q} /></p>
      ))}
    </div>
  );
};

/* ---------- #22 M4L3-S06 ---------- */
const WorkedPage: React.FC<{ screen: ScreenItem; md: string }> = ({ screen, md }) => {
  const rows = parseBullets(md);
  const problem = rows[0];
  const caution = rows.find((r) => r.label.includes('ข้อควรระวัง'));
  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
      <Asset screen={screen} className="lg:col-span-5" />
      <div className="min-w-0 space-y-3 lg:col-span-7" data-worked>
        {problem && (
          <section className="rounded-xl border-2 border-sky-300 bg-white p-3 sm:p-4">
            <h4 className="text-sm font-extrabold text-sky-900"><Md text={problem.label} /></h4>
            <p className="mt-1 max-w-[70ch] text-sm leading-7 text-slate-800"><Md text={problem.body.replace(/:$/, '')} /></p>
            {problem.children.length > 0 && (
              <ul className="mt-2 space-y-2 border-t border-slate-200 pt-2">
                {problem.children.map((c, i) => {
                  const given = !/^\d+\./.test(c);
                  return (
                    <li key={i} className={`rounded-lg px-2.5 py-1.5 text-sm leading-7 ${given ? 'bg-slate-100 text-slate-800' : 'border border-emerald-200 bg-emerald-50/60 text-emerald-950'}`}>
                      <Md text={c} />
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}
        {caution && (
          <Callout tone="amber" label={caution.label}>
            <p className="max-w-[70ch] leading-7"><Md text={caution.body} /></p>
          </Callout>
        )}
      </div>
    </div>
  );
};

/* ---------- #25/#26/#28 M4L4: left box (asset) only — the right-hand text now lives in the narration ---------- */
const AssetOnly: React.FC<{ screen: ScreenItem }> = ({ screen }) => (
  <div className="mx-auto flex w-full max-w-5xl items-center justify-center lg:min-h-[52vh]">
    <div className="w-full">
    <Asset screen={screen} />
    </div>
  </div>
);

export const Batch2Layout: React.FC<{ screen: ScreenItem; markdown: string; step?: number }> = ({ screen, markdown, step }) => {
  const render = () => {
    switch (screen.screenId) {
      case 'M3L4-S07':
        return <WorkshopSolution screen={screen} md={markdown} />;
      case 'M3L4-S08':
        return <BridgeSummary screen={screen} md={markdown} />;
      case 'M4L1-S02':
        return <VoiceDefinition screen={screen} md={markdown} tone="sky" />;
      case 'M4L1-S03':
        return <VoiceDefinition screen={screen} md={markdown} tone="rose" />;
      case 'M4L1-S04':
        return <QuadrantMatrix md={markdown} />;
      case 'M4L2-S01':
        return <SpecAnatomy screen={screen} md={markdown} />;
      case 'M4L2-S02':
        return <SpecSides md={markdown} />;
      case 'M4L2-S04':
        return <LabPage md={markdown}><VopInsideVocExplorer /></LabPage>;
      case 'M4L3-S01':
        return <CpPage screen={screen} md={markdown} />;
      case 'M4L3-S02':
        return <CpkPage screen={screen} md={markdown} />;
      case 'M4L3-S03':
        return <SigmaPage md={markdown} />;
      case 'M4L3-S04':
        return <PpPage screen={screen} md={markdown} />;
      case 'M4L3-S06':
        return <WorkedPage screen={screen} md={markdown} />;
      case 'M4L3-S07':
        return <LabPage md={markdown}><CpVsCpkPlayground /></LabPage>;
      case 'M4L4-S01':
      case 'M4L4-S02':
      case 'M4L4-S04':
        return <AssetOnly screen={screen} />;
      default:
        return null;
    }
  };
  return <StepContext.Provider value={step}>{render()}</StepContext.Provider>;
};
