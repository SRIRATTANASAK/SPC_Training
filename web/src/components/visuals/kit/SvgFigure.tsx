import React from 'react';
import { uiT } from '../../../lib/uiI18n';

// Standard frame for the SPC teaching visuals (PILOT-VISUALS-2026-12-05):
// Thai figcaption, optional "teaching data" badge, and a responsive guard
// (min-w-0 + overflow-hidden) so a chart can never push the page wider than the screen.
// Each <svg> inside carries its own role="img" + Thai <title> (see SpcChart).

interface Props {
  caption: string;
  /** show the "ข้อมูลตัวอย่างเพื่อการสอน" badge */
  teachingData?: boolean;
  /** `column` = 5/12 figure column (capped width below lg), `stacked` = full width above the text */
  mode?: 'column' | 'stacked';
  children: React.ReactNode;
  /** short HTML notes under the chart(s) */
  notes?: React.ReactNode;
  /** number of reveal steps (rendered as data-step-count; omitted when undefined so earlier figures are unchanged) */
  stepCount?: number;
}

export const TEACHING_DATA_LABEL = 'ข้อมูลตัวอย่างเพื่อการสอน';

// Combining bars (X̄ = X + U+0304, X̿ = X + U+033F) render offset in the site font,
// so turn "X̄ / R̄ / MR̄ / X̿" into real CSS overlines (double for X̿).
const BAR_RE = /([A-Za-z]+)([̄̿])/g;
const barString = (s: string): React.ReactNode => {
  if (!BAR_RE.test(s)) return s;
  BAR_RE.lastIndex = 0;
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = BAR_RE.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    out.push(
      <span
        key={m.index}
        style={{ textDecorationLine: 'overline', textDecorationStyle: m[2] === '̿' ? 'double' : 'solid' }}
      >
        {m[1]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
};
/** recursively apply barString to text children of host elements (component elements are left alone) */
export const withBars = (node: React.ReactNode): React.ReactNode =>
  React.Children.map(node, (child) => {
    if (typeof child === 'string') return barString(child);
    if (
      React.isValidElement<{ children?: React.ReactNode }>(child) &&
      (typeof child.type === 'string' || child.type === React.Fragment) &&
      child.props.children !== undefined
    ) {
      return React.cloneElement(child, undefined, withBars(child.props.children));
    }
    return child;
  });

export const SvgFigure: React.FC<Props> = ({ caption, teachingData = true, mode = 'column', children, notes, stepCount }) => (
  <figure
    data-svg-figure=""
    data-step-count={stepCount}
    className={`w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm sm:p-3 ${
      mode === 'column' ? 'mx-auto max-w-2xl lg:max-w-none' : ''
    }`}
  >
    {teachingData && (
      <div className="mb-1.5 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">
        {uiT(TEACHING_DATA_LABEL)}
      </div>
    )}
    <div className="min-w-0 space-y-2">{withBars(children)}</div>
    {notes && <div className="mt-2 space-y-1 text-xs leading-relaxed text-slate-700 sm:text-sm">{withBars(notes)}</div>}
    <figcaption className="mt-2 rounded-lg bg-white px-3 py-1.5 text-center text-xs text-slate-900">{barString(caption)}</figcaption>
  </figure>
);
