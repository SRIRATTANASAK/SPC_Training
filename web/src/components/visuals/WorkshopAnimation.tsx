import React, { useEffect, useMemo, useRef, useState } from 'react';
import { uiT } from '../../lib/uiI18n';

/* REVIEW-2026-12-06 batch 3 #30 — M4L4-S06 (AST-M4-018): 7-step walkthrough
   X̄ → R̄ → s → Cp → Cpk → Pp → Ppk. Every number is computed here from the workshop CSV rows
   (moduleData.workshops.capabilitySubgroups). SVG + CSS only. Autoplay is opt-in (press "เล่น") and is
   disabled when prefers-reduced-motion: reduce; next / back / reset always work. */

export type WorkshopRow = { Subgroup_ID: string; Sample_No: string; Pin_Length_mm: string };

const LSL = 9.85;
const USL = 10.15;
const D2 = 2.326; // n = 5
const OUT_OF_CONTROL = ['SG-07', 'SG-15', 'SG-16', 'SG-18', 'SG-19', 'SG-20'];

type Group = { id: string; values: number[]; mean: number; range: number; dropped: boolean };

const STEPS = [
  { cue: 'ws_xbar', sym: 'X̄', title: 'ค่าเฉลี่ยรวม X̿', say: 'หาค่าเฉลี่ยของแต่ละกลุ่มย่อย แล้วเฉลี่ยทุกกลุ่มอีกครั้ง' },
  { cue: 'ws_rbar', sym: 'R̄', title: 'พิสัยเฉลี่ย R̄ และ σ̂ (within)', say: 'หาพิสัย (สูง−ต่ำ) ของแต่ละกลุ่ม เฉลี่ยเป็น R̄ แล้วหารด้วย d2 ได้ σ̂' },
  { cue: 'ws_s', sym: 's', title: 'ส่วนเบี่ยงเบนมาตรฐานรวม s (overall)', say: 'ใช้ข้อมูลดิบทุกชิ้นคำนวณ s ซึ่งรวมความแปรปรวนระหว่างกลุ่มด้วย' },
  { cue: 'ws_cp', sym: 'Cp', title: 'Cp: ความกว้างสเปกเทียบ 6σ̂', say: 'เทียบความกว้างสเปกกับความกว้างของกระบวนการ (ไม่สนใจว่าอยู่กลางหรือไม่)' },
  { cue: 'ws_cpk', sym: 'Cpk(AIAG)', title: 'Cpk(AIAG): วัดจากค่าเฉลี่ยไปด้านที่ใกล้สเปกที่สุด', say: 'ใช้ระยะถึงขอบสเปกที่ใกล้กว่า หารด้วย 3σ̂' },
  { cue: 'ws_pp', sym: 'Pp', title: 'Pp: เหมือน Cp แต่ใช้ s (overall)', say: 'ใช้ความแปรปรวนระยะยาว s แทน σ̂' },
  { cue: 'ws_ppk', sym: 'Cpk(JEDEC)', title: 'Cpk(JEDEC): เหมือน Cpk(AIAG) แต่ใช้ s (overall)', say: 'ค่าสุดท้ายที่ใช้ตัดสินสมรรถนะระยะยาว' },
] as const;

const f2 = (v: number) => (Math.round(v * 100) / 100).toFixed(2);
const f4 = (v: number) => v.toFixed(4);

export function buildGroups(rows: WorkshopRow[]): Group[] {
  const m = new Map<string, number[]>();
  rows.forEach((r) => {
    const a = m.get(r.Subgroup_ID) ?? [];
    a.push(parseFloat(r.Pin_Length_mm));
    m.set(r.Subgroup_ID, a);
  });
  return Array.from(m.entries()).map(([id, values]) => ({
    id,
    values,
    mean: values.reduce((a, b) => a + b, 0) / values.length,
    range: Math.max(...values) - Math.min(...values),
    dropped: OUT_OF_CONTROL.includes(id),
  }));
}

export function computeStats(groups: Group[]) {
  const n = groups.length;
  const xbb = groups.reduce((a, g) => a + g.mean, 0) / n;
  const rbar = groups.reduce((a, g) => a + g.range, 0) / n;
  const all = groups.flatMap((g) => g.values);
  const mean = all.reduce((a, b) => a + b, 0) / all.length;
  const s = Math.sqrt(all.reduce((a, b) => a + (b - mean) ** 2, 0) / (all.length - 1));
  const sw = rbar / D2;
  const near = Math.min(USL - xbb, xbb - LSL);
  return {
    n,
    xbb,
    rbar,
    s,
    sw,
    near,
    side: USL - xbb <= xbb - LSL ? 'USL' : 'LSL',
    cp: (USL - LSL) / (6 * sw),
    cpk: near / (3 * sw),
    pp: (USL - LSL) / (6 * s),
    ppk: near / (3 * s),
  };
}

const W = 360;
const X0 = 22;
const X1 = 342;

export const WorkshopAnimation: React.FC<{ rows?: WorkshopRow[] }> = ({ rows = [] }) => {
  const [cleaned, setCleaned] = useState(false);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setPlaying(false); // autoplay only is disabled; manual controls stay
    };
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, []);

  const all = useMemo(() => buildGroups(rows), [rows]);
  const used = useMemo(() => (cleaned ? all.filter((g) => !g.dropped) : all), [all, cleaned]);
  const st = useMemo(() => (used.length ? computeStats(used) : null), [used]);

  useEffect(() => {
    if (!playing || reduced) return;
    timer.current = setInterval(() => {
      setStep((s) => {
        if (s >= STEPS.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 2400);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing, reduced]);

  if (!st) {
    return <div className="rounded-xl border border-slate-300 p-3 text-sm">{uiT('ไม่พบข้อมูล CSV ของ Workshop')}</div>;
  }

  const cur = STEPS[step];
  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));
  const reset = () => {
    setPlaying(false);
    setStep(0);
  };
  const play = () => {
    if (reduced) return;
    if (step >= STEPS.length - 1) setStep(0);
    setPlaying((p) => !p);
  };

  /* ---------- panel drawing helpers ---------- */
  const gx = (i: number) => X0 + 8 + (i + 0.5) * ((X1 - X0 - 16) / all.length);
  const dim = (g: Group) => cleaned && g.dropped;
  const meansAll = all.map((g) => g.mean);
  const mMin = Math.min(...meansAll, LSL + 0.2);
  const mMax = Math.max(...meansAll);
  const my = (v: number) => 24 + (1 - (v - (mMin - 0.01)) / (mMax - mMin + 0.02)) * 120;
  const rMax = Math.max(...all.map((g) => g.range));
  const ry = (v: number) => 144 - (v / rMax) * 112;
  const rawMin = Math.min(...all.flatMap((g) => g.values));
  const rawMax = Math.max(...all.flatMap((g) => g.values));
  const vy = (v: number) => 24 + (1 - (v - rawMin) / (rawMax - rawMin)) * 120;

  const sigma = step >= 5 ? st.s : st.sw;
  const xMin = 9.76;
  const xMax = 10.26;
  const px = (v: number) => X0 + ((v - xMin) / (xMax - xMin)) * (X1 - X0);
  const bell = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const v = xMin + ((xMax - xMin) * i) / 80;
      const y = Math.exp(-0.5 * ((v - st.xbb) / sigma) ** 2);
      pts.push(`${i === 0 ? 'M' : 'L'}${px(v).toFixed(1)} ${(150 - 92 * y).toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  const isData = step <= 2;
  const lowPx = px(st.xbb - 3 * sigma);
  const highPx = px(st.xbb + 3 * sigma);
  const isK = step === 4 || step === 6;

  const formula = (() => {
    switch (step) {
      case 0:
        return `X̿ = (X̄₁ + … + X̄${st.n}) / ${st.n} = ${f4(st.xbb)} mm`;
      case 1:
        return `R̄ = ${f4(st.rbar)} mm  →  σ̂ = R̄ / d2 = ${f4(st.rbar)} / ${D2} = ${f4(st.sw)} mm`;
      case 2:
        return `s = √[ Σ(x − x̄)² / (N − 1) ] = ${f4(st.s)} mm  (N = ${st.n * 5})`;
      case 3:
        return `Cp = (USL − LSL) / (6 × σ̂) = ${f2(USL - LSL)} / (6 × ${f4(st.sw)}) = ${f2(st.cp)}`;
      case 4:
        return `Cpk(AIAG) = min(USL − X̿, X̿ − LSL) / (3 × σ̂) = ${f4(st.near)} / (3 × ${f4(st.sw)}) = ${f2(st.cpk)}  (${uiT('ด้าน {0}', st.side)})`;
      case 5:
        return `Pp = (USL − LSL) / (6 × s) = ${f2(USL - LSL)} / (6 × ${f4(st.s)}) = ${f2(st.pp)}`;
      default:
        return `Cpk(JEDEC) = min(USL − X̿, X̿ − LSL) / (3 × s) = ${f4(st.near)} / (3 × ${f4(st.s)}) = ${f2(st.ppk)}  (${uiT('ด้าน {0}', st.side)})`;
    }
  })();

  const summary = [
    ['X̿', f4(st.xbb), 0],
    ['R̄', f4(st.rbar), 1],
    ['s', f4(st.s), 2],
    ['Cp', f2(st.cp), 3],
    ['Cpk(AIAG)', f2(st.cpk), 4],
    ['Pp', f2(st.pp), 5],
    ['Cpk(JEDEC)', f2(st.ppk), 6],
  ] as const;

  const btn =
    'min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm';

  return (
    <div
      className="min-w-0 space-y-3 rounded-xl border border-teal-500/40 bg-slate-50 p-3 dark:bg-slate-900/70"
      data-asset-m4-018
      data-step={step + 1}
      data-cue={cur.cue}
      data-playing={playing ? 'true' : 'false'}
      data-reduced-motion={reduced ? 'true' : 'false'}
    >
      <style>{`@media (prefers-reduced-motion: no-preference){.ws-fade{animation:wsFade .45s ease-out both}}@keyframes wsFade{from{opacity:0}to{opacity:1}}`}</style>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-bold text-teal-700 dark:text-teal-700">
          {uiT('Workshop: คำนวณทีละขั้นจากข้อมูลจริง ({0} กลุ่มย่อย × 5 ชิ้น)', st.n)}
        </div>
        <div className="flex gap-2" role="group" aria-label={uiT('เลือกชุดข้อมูลที่ใช้คำนวณ')}>
          <button
            type="button"
            aria-label={uiT('ใช้ข้อมูลดิบทั้ง 20 กลุ่ม')}
            aria-pressed={!cleaned}
            onClick={() => setCleaned(false)}
            className={`${btn} ${!cleaned ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-700'}`}
          >
            {uiT('ข้อมูลดิบ (20 กลุ่ม)')}
          </button>
          <button
            type="button"
            aria-label={uiT('ใช้ข้อมูลหลังตัด 6 กลุ่มที่หลุดเส้นควบคุม เหลือ 14 กลุ่ม')}
            aria-pressed={cleaned}
            onClick={() => setCleaned(true)}
            className={`${btn} ${cleaned ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'}`}
          >
            {uiT('หลังตัด 6 กลุ่ม (เหลือ 14)')}
          </button>
        </div>
      </div>

      {/* step chips */}
      <ol className="grid grid-cols-7 gap-1" aria-label={uiT('ลำดับ 7 ขั้นตอนการคำนวณ')}>
        {STEPS.map((s, i) => (
          <li key={s.cue}>
            <button
              type="button"
              data-chip={i + 1}
              aria-label={uiT('ไปขั้นที่ {0}: {1}', i + 1, s.sym)}
              aria-current={i === step ? 'step' : undefined}
              onClick={() => setStep(i)}
              className={`w-full rounded-md border px-0.5 py-1 text-xs font-bold sm:text-sm ${
                i === step
                  ? 'border-teal-600 bg-teal-600 text-white'
                  : i < step
                    ? 'border-teal-300 bg-teal-50 text-teal-800'
                    : 'border-slate-300 bg-white text-slate-600'
              }`}
            >
              {i + 1}. {s.sym}
            </button>
          </li>
        ))}
      </ol>

      <div className="mx-auto w-full max-w-[560px] rounded-lg border border-slate-200 bg-white p-2">
        <svg viewBox={`0 0 ${W} 176`} className="block h-auto w-full" role="img" aria-label={uiT('ภาพประกอบขั้นที่ {0}: {1}', step + 1, uiT(cur.title))}>
          <title>{uiT('ขั้นที่ {0}: {1}', step + 1, uiT(cur.title))}</title>
          <g key={`${step}-${cleaned}`} className="ws-fade">
            {isData ? (
              <>
                <line x1={X0} y1="146" x2={X1} y2="146" stroke="#94a3b8" />
                {step === 0 &&
                  all.map((g, i) => (
                    <circle key={g.id} cx={gx(i)} cy={my(g.mean)} r="4.5" fill={dim(g) ? '#cbd5e1' : g.dropped ? '#f43f5e' : '#0d9488'} />
                  ))}
                {step === 0 && (
                  <>
                    <line x1={X0} y1={my(st.xbb)} x2={X1} y2={my(st.xbb)} stroke="#0284c7" strokeWidth="2" strokeDasharray="5 3" />
                    <text x={X0 + 2} y={my(st.xbb) - 5} fontSize="14" fontWeight="700" fill="#0369a1">{`X̿ = ${f4(st.xbb)}`}</text>
                  </>
                )}
                {step === 1 &&
                  all.map((g, i) => (
                    <rect key={g.id} x={gx(i) - 6} y={ry(g.range)} width="12" height={144 - ry(g.range)} fill={dim(g) ? '#e2e8f0' : '#14b8a6'} />
                  ))}
                {step === 1 && (
                  <>
                    <line x1={X0} y1={ry(st.rbar)} x2={X1} y2={ry(st.rbar)} stroke="#d97706" strokeWidth="2" strokeDasharray="5 3" />
                    <text x={X0 + 2} y={ry(st.rbar) - 5} fontSize="14" fontWeight="700" fill="#b45309">{`R̄ = ${f4(st.rbar)}  σ̂ = ${f4(st.sw)}`}</text>
                  </>
                )}
                {step === 2 && (
                  <>
                    <rect x={X0} y={vy(st.xbb + st.s)} width={X1 - X0} height={vy(st.xbb - st.s) - vy(st.xbb + st.s)} fill="#fde68a" opacity="0.6" />
                    {all.map((g, i) =>
                      g.values.map((v, j) => (
                        <circle key={`${g.id}-${j}`} cx={gx(i) + (j - 2) * 2.6} cy={vy(v)} r="1.8" fill={dim(g) ? '#cbd5e1' : '#334155'} />
                      ))
                    )}
                    <line x1={X0} y1={vy(st.xbb)} x2={X1} y2={vy(st.xbb)} stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 3" />
                    <text x={X0 + 2} y="18" fontSize="14" fontWeight="700" fill="#b45309">{uiT('แถบสีเหลือง = X̿ ± s  (s = {0})', f4(st.s))}</text>
                  </>
                )}
                <text x={W / 2} y="166" textAnchor="middle" fontSize="14" fill="#475569">
                  {uiT(step === 1 ? 'พิสัยของแต่ละกลุ่มย่อย (SG-01 → SG-20)' : 'กลุ่มย่อย SG-01 → SG-20 (สีจาง = ถูกตัดออก)')}
                </text>
              </>
            ) : (
              <>
                <rect x={lowPx} y="50" width={highPx - lowPx} height="100" fill={isK ? '#fde68a' : '#bae6fd'} opacity="0.55" />
                <path d={bell} fill="none" stroke="#0369a1" strokeWidth="2.5" />
                <line x1={X0} y1="150" x2={X1} y2="150" stroke="#94a3b8" />
                <line x1={px(LSL)} y1="28" x2={px(LSL)} y2="150" stroke="#dc2626" strokeWidth="2" />
                <line x1={px(USL)} y1="28" x2={px(USL)} y2="150" stroke="#dc2626" strokeWidth="2" />
                <line x1={px(st.xbb)} y1="40" x2={px(st.xbb)} y2="150" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x={px(LSL)} y="22" textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">{`LSL ${LSL}`}</text>
                <text x={px(USL)} y="22" textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">{`USL ${USL}`}</text>
                <text x={px(st.xbb)} y="164" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f766e">{`X̿ ${f4(st.xbb)}`}</text>
                {isK ? (
                  <>
                    <line
                      x1={px(st.xbb)}
                      y1="120"
                      x2={st.side === 'USL' ? px(USL) : px(LSL)}
                      y2="120"
                      stroke="#b45309"
                      strokeWidth="3"
                    />
                    <text x={(px(st.xbb) + (st.side === 'USL' ? px(USL) : px(LSL))) / 2} y="114" textAnchor="middle" fontSize="14" fontWeight="700" fill="#b45309">
                      {uiT('ใกล้สุด {0}', f4(st.near))}
                    </text>
                  </>
                ) : (
                  <>
                    <line x1={px(LSL)} y1="128" x2={px(USL)} y2="128" stroke="#b45309" strokeWidth="3" />
                    <text x={W / 2} y="122" textAnchor="middle" fontSize="14" fontWeight="700" fill="#b45309">{uiT('กว้างสเปก {0}', f2(USL - LSL))}</text>
                    <text x={W / 2} y="143" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369a1">{`6σ = ${f4(6 * sigma)}`}</text>
                  </>
                )}
              </>
            )}
          </g>
        </svg>
      </div>

      <div className="rounded-lg border border-teal-300 bg-teal-50 p-2.5 text-xs sm:text-sm" aria-live="polite" data-step-panel>
        <div className="font-bold text-teal-800">{uiT('ขั้นที่ {0} / 7 — {1}', step + 1, uiT(cur.title))}</div>
        <div className="text-slate-600">{uiT(cur.say)}</div>
        <div className="mt-1 break-words font-mono font-bold text-slate-900" data-formula>{formula}</div>
      </div>

      <div className="grid grid-cols-4 gap-1 text-center sm:grid-cols-7" aria-label={uiT('ค่าที่คำนวณได้ตามลำดับ')}>
        {summary.map(([k, v, at]) => (
          <div
            key={k}
            data-result={k}
            data-shown={at <= step ? 'true' : 'false'}
            className={`rounded-md border px-1 py-1 text-xs ${at <= step ? 'border-teal-400 bg-white font-bold text-slate-900' : 'border-slate-200 bg-slate-100 text-slate-500'}`}
          >
            <div>{k}</div>
            <div>{at <= step ? v : '—'}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          data-ctl="play"
          aria-label={uiT(playing ? 'หยุดเล่นอัตโนมัติ' : 'เล่นอัตโนมัติทีละขั้น')}
          disabled={reduced}
          onClick={play}
          className={`${btn} bg-teal-600 text-white`}
        >
          {uiT(playing ? '⏸ หยุด' : '▶ เล่น')}
        </button>
        <button type="button" data-ctl="back" aria-label={uiT('ย้อนกลับไปขั้นก่อนหน้า')} disabled={step === 0} onClick={back} className={`${btn} bg-slate-200 text-slate-800`}>
          {uiT('◀ ย้อนกลับ')}
        </button>
        <button type="button" data-ctl="next" aria-label={uiT('ไปขั้นถัดไป')} disabled={step === STEPS.length - 1} onClick={next} className={`${btn} bg-slate-200 text-slate-800`}>
          {uiT('ขั้นถัดไป ▶')}
        </button>
        <button type="button" data-ctl="reset" aria-label={uiT('รีเซ็ตกลับไปขั้นที่ 1')} onClick={reset} className={`${btn} bg-slate-200 text-slate-800`}>
          {uiT('↺ รีเซ็ต')}
        </button>
        {reduced && (
          <span className="text-xs text-slate-600" data-reduced-note>
            {uiT('ตั้งค่าลดการเคลื่อนไหวเปิดอยู่: ปิดการเล่นอัตโนมัติ ใช้ปุ่ม "ขั้นถัดไป" แทน')}
          </span>
        )}
      </div>

      {!cleaned ? (
        <p className="text-xs text-rose-700 sm:text-sm">
          {uiT('ข้อมูลดิบมี 6 กลุ่มที่หลุดเส้นควบคุม ({0}) จึงยังสรุปความสามารถถาวรไม่ได้', OUT_OF_CONTROL.join(', '))}
        </p>
      ) : (
        <p className="text-xs text-emerald-700 sm:text-sm">
          {uiT('หลังตัด 6 กลุ่มเหลือ 14 กลุ่ม (น้อยกว่า 25) จึงเป็นค่าเบื้องต้น (Preliminary) เท่านั้น')}
        </p>
      )}
    </div>
  );
};
