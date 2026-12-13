import React from 'react';
import { mean, round, sd } from './kit/SpcChart';
import { SvgFigure } from './kit/SvgFigure';
import { COLUMN, FONT, ResponsiveSvg, STACKED, STACKED_MID, SvgShell } from './kit/ResponsiveSvg';
import { DistributionCurve } from './kit/DistributionCurve';
import { IntervalBars } from './kit/IntervalBars';
import { SamplingDiagram, type Unit } from './kit/SamplingDiagram';
import { FlowDiagram } from './kit/FlowDiagram';
import { fCdf, normCdf, normInv, seeded, tCdf, tInv } from './kit/stats';
import type { VisualProps } from './Module5Visuals';

// ---------------------------------------------------------------------------
// Module 3 static visuals (M3-VISUALS-2026-12-05, V1–V17)
// Page values are quoted from module-03.json; every derived number is computed here.
// Series created for teaching carry the "ข้อมูลตัวอย่างเพื่อการสอน" badge.
// ---------------------------------------------------------------------------

const f2 = (v: number) => v.toFixed(2);
const f3 = (v: number) => v.toFixed(3);
const f4 = (v: number) => v.toFixed(4);
const pick = (seed: number, n: number, k: number) => {
  const { r } = seeded(seed);
  const s = new Set<number>();
  while (s.size < k) s.add(Math.floor(r() * n));
  return [...s].sort((a, b) => a - b);
};

/* ---------- page values (module-03.json) ---------- */
export const PAGE = {
  mcA: { mean: 119.5, s: 1.581, n: 20, target: 120.0, ciLo: 118.76, ciHi: 120.24, t: -1.415, p: 0.173 },
  mcB: { mean: 125.15, s: 1.29, n: 20 },
  workshop: { diff: 5.65, t: 12.383, df: 38, ciLo: 4.726, ciHi: 6.574, se: 0.4563 },
  practical: { n: 10000, diff: 0.002, sigma: 0.06, p: 0.001 },
  alpha: 0.05,
  powerTarget: 0.8,
  systematicK: 50,
};

/* ========== V1 · M3L1-S01 · AST-M3-001 ========== */
export const V1_POP = (() => {
  const { gauss } = seeded(301);
  return Array.from({ length: 60 }, () => round(120 + 1.5 * gauss(), 2));
})();
export const V1_PICK = pick(302, 60, 8);
export const v1Numbers = () => {
  const mu = mean(V1_POP);
  const xbar = mean(V1_PICK.map((i) => V1_POP[i]));
  return { mu, xbar, error: xbar - mu };
};
export const AstM3001PopulationSample: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v1Numbers();
  const units: Unit[] = V1_POP.map((_, i) => ({ picked: V1_PICK.includes(i) }));
  return (
    <SvgFigure caption={caption} stepCount={3}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <SamplingDiagram
            w={w}
            title={`ประชากร ${V1_POP.length} ชิ้น และตัวอย่าง ${V1_PICK.length} ชิ้นที่สุ่มได้ ค่าเฉลี่ยต่างกันเพราะ sampling error`}
            units={units}
            cols={12}
            headLines={[`ประชากร ${V1_POP.length} ชิ้น → สุ่ม ${V1_PICK.length} ชิ้น (สีเข้ม)`]}
            footLines={[`μ ประชากร = ${f2(v.mu)} N`, `ค่าเฉลี่ยตัวอย่าง = ${f2(v.xbar)} N`, `ต่างกัน ${f2(v.error)} N = sampling error`]}
            step={step}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ---------- REVIEW-2026-12-06 · sampling families (AST-M3-002 / AST-M3-003) ---------- */
export const PROB_METHODS = ['Simple Random', 'Systematic', 'Stratified', 'Cluster', 'Multi-stage'];
export const NONPROB_METHODS = ['Convenience', 'Purposive', 'Quota', 'Snowball'];
export const NONPROB_LABEL = 'หลักการสุ่มตัวอย่างทั่วไป (เสริม) · ระดับความมั่นใจต่ำ';
const FamilyMapSvg: React.FC<{ w: number }> = ({ w }) => {
  const gap = 8;
  const bw = (w - 12 - gap) / 2;
  const x0 = 6;
  const x1 = x0 + bw + gap;
  const rh = 26;
  const top = 44;
  const h = top + PROB_METHODS.length * rh + 62;
  return (
    <SvgShell w={w} h={h} title="ผังการสุ่ม 2 ตระกูล: Probability 5 วิธี และ Non-probability 4 วิธี โดย Simple Random กับ Systematic อยู่ในตระกูล Probability" data={{ families: 2, prob: PROB_METHODS.length, nonprob: NONPROB_METHODS.length }}>
      <rect x={x0} y={4} width={bw} height={34} rx={6} fill="#0369a1" />
      <text x={x0 + bw / 2} y={19} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#fff">Probability (5)</text>
      <text x={x0 + bw / 2} y={33} textAnchor="middle" fontSize={FONT} fill="#e0f2fe">ใช้กับ SPC ได้</text>
      <rect x={x1} y={4} width={bw} height={34} rx={6} fill="#b45309" />
      <text x={x1 + bw / 2} y={19} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#fff">Non-probability (4)</text>
      <text x={x1 + bw / 2} y={33} textAnchor="middle" fontSize={FONT} fill="#fef3c7">ใช้กับ SPC ไม่ได้</text>
      {PROB_METHODS.map((m, i) => {
        const here = i < 2;
        return (
          <g key={m} data-method={m} data-here={here ? 1 : 0}>
            <rect x={x0} y={top + i * rh} width={bw} height={rh - 4} rx={4} fill={here ? '#bae6fd' : '#f0f9ff'} stroke={here ? '#0369a1' : '#7dd3fc'} strokeWidth={here ? 2 : 1} />
            <text x={x0 + 6} y={top + i * rh + 15} fontSize={FONT} fontWeight={here ? 700 : 400} fill="#0f172a">{here ? '★ ' : ''}{m}</text>
          </g>
        );
      })}
      {NONPROB_METHODS.map((m, i) => (
        <g key={m} data-method={m}>
          <rect x={x1} y={top + i * rh} width={bw} height={rh - 4} rx={4} fill="#fffbeb" stroke="#f59e0b" />
          <text x={x1 + 6} y={top + i * rh + 15} fontSize={FONT} fill="#0f172a">{m}</text>
        </g>
      ))}
      <text x={x0} y={top + PROB_METHODS.length * rh + 14} fontSize={FONT} fontWeight={700} fill="#0369a1">★ = วิธีที่อธิบายในหน้านี้ (SRS + Systematic)</text>
      <text x={x0} y={top + PROB_METHODS.length * rh + 32} fontSize={FONT} fill="#92400e">ฝั่งขวา: หลักการทั่วไป (เสริม) ความมั่นใจต่ำ</text>
      <text x={x0} y={top + PROB_METHODS.length * rh + 48} fontSize={FONT} fill="#92400e">อคติสูง จึงไม่ใช้สรุปผล SPC</text>
    </SvgShell>
  );
};

/** cluster (take whole clusters) vs multi-stage (clusters first, then units inside) — 6 clusters of 2×2 units */
const ClusterSvg: React.FC<{ w: number; multi: boolean }> = ({ w, multi }) => {
  const cols = 3;
  const cw = (w - 12) / cols;
  const cellH = 54;
  const h = 26 + 2 * cellH + 26;
  const chosen = multi ? [0, 3, 5] : [1, 4];
  const innerPick = [0, 3]; // two units inside each chosen cluster (multi-stage)
  return (
    <SvgShell w={w} h={h} title={multi ? 'Multi-stage: สุ่มเลือกกลุ่มก่อน แล้วสุ่มบางชิ้นภายในกลุ่มที่ได้' : 'Cluster: สุ่มเลือกทั้งกลุ่ม แล้วตรวจทุกชิ้นในกลุ่มนั้น'} data={{ panel: multi ? 'multistage' : 'cluster' }}>
      <text x={6} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">{multi ? 'Multi-stage: เลือกกลุ่ม → สุ่มบางชิ้นในกลุ่ม' : 'Cluster: เลือกทั้งกลุ่ม → ตรวจทุกชิ้น'}</text>
      {Array.from({ length: 6 }, (_, c) => {
        const gx = 6 + (c % cols) * cw;
        const gy = 22 + Math.floor(c / cols) * cellH;
        const on = chosen.includes(c);
        return (
          <g key={c} data-cluster={c} data-picked={on ? 1 : 0}>
            <rect x={gx + 2} y={gy} width={cw - 6} height={cellH - 6} rx={5} fill={on ? '#e0f2fe' : '#f8fafc'} stroke={on ? '#0369a1' : '#cbd5e1'} strokeWidth={on ? 2 : 1} />
            {Array.from({ length: 4 }, (_, u) => {
              const ux = gx + cw / 2 - 12 + (u % 2) * 18;
              const uy = gy + 14 + Math.floor(u / 2) * 18;
              const filled = on && (!multi || innerPick.includes(u));
              return <circle key={u} cx={ux} cy={uy} r={6} fill={filled ? '#0369a1' : '#fff'} stroke={on ? '#0369a1' : '#94a3b8'} />;
            })}
          </g>
        );
      })}
      <text x={6} y={h - 8} fontSize={FONT} fill="#334155">{multi ? 'เช่น สุ่มพาเลท 3 จาก 6 → หยิบ 2 ชิ้นจากแต่ละพาเลท' : 'เช่น สุ่มพาเลท 2 จาก 6 → วัดทุกชิ้นในพาเลทนั้น'}</text>
    </SvgShell>
  );
};

/* ========== V2 · M3L1-S02 · AST-M3-002 ========== */
export const V2_RANDOM = pick(311, 30, 6);
export const V2_K = 5;
export const V2_SYSTEMATIC = Array.from({ length: 30 }, (_, i) => i).filter((i) => i % V2_K === 2);
export const AstM3002RandomSystematic: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure
    caption={caption}
    stepCount={3}
    notes={<p>ภาพย่อ 30 ชิ้น: สุ่มอย่างง่าย {V2_RANDOM.length} ชิ้น · Systematic ทุก ๆ k = {V2_K} ชิ้น (บทยกตัวอย่าง k = {PAGE.systematicK})</p>}
  >
    <ResponsiveSvg wide={COLUMN} render={(w) => <FamilyMapSvg w={w} />} />
    <ResponsiveSvg
      wide={COLUMN}
      render={(w) => (
        <SamplingDiagram
          w={w}
          title="แผง ก สุ่มอย่างง่าย ทุกชิ้นมีโอกาสถูกเลือกเท่ากัน"
          units={Array.from({ length: 30 }, (_, i) => ({ picked: V2_RANDOM.includes(i) }))}
          cols={10}
          headLines={['(ก) Simple Random — โอกาสเท่ากันทุกชิ้น']}
          step={step}
        />
      )}
    />
    <ResponsiveSvg
      wide={COLUMN}
      render={(w) => (
        <SamplingDiagram
          w={w}
          title={`แผง ข สุ่มแบบมีระบบ หยิบทุก ๆ ${V2_K} ชิ้น`}
          units={Array.from({ length: 30 }, (_, i) => ({ picked: V2_SYSTEMATIC.includes(i) }))}
          cols={10}
          headLines={[`(ข) Systematic — ทุก ๆ k = ${V2_K} ชิ้น`]}
          footLines={['ระวัง: รอบสุ่มตรงกับรอบแกว่งของเครื่อง']}
          step={step}
        />
      )}
    />
  </SvgFigure>
);

/* ========== V3 · M3L1-S03 · AST-M3-003 ========== */
export const V3_STRATA = [24, 16, 8];
export const V3_N = 12;
export const v3Alloc = () => {
  const N = V3_STRATA.reduce((a, b) => a + b, 0);
  return V3_STRATA.map((Ni) => (V3_N * Ni) / N);
};
export const AstM3003Stratified: React.FC<VisualProps> = ({ caption, step }) => {
  const alloc = v3Alloc();
  const units: Unit[] = [];
  V3_STRATA.forEach((Ni, g) => {
    const chosen = pick(321 + g, Ni, Math.round(alloc[g]));
    for (let i = 0; i < Ni; i++) units.push({ group: g, picked: chosen.includes(i) });
  });
  const N = V3_STRATA.reduce((a, b) => a + b, 0);
  return (
    <SvgFigure caption={caption} stepCount={3}>
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <SamplingDiagram
            w={w}
            title={`แบ่งประชากร ${N} ชิ้นเป็น 3 ชั้น แล้วสุ่มตามสัดส่วนรวม ${V3_N} ชิ้น`}
            units={units}
            cols={8}
            groupLabels={V3_STRATA.map((Ni, g) => `ชั้น ${'ABC'[g]} (${Ni})`)}
            headLines={[`แบ่งชั้นก่อน แล้วสุ่มตามสัดส่วน n = ${V3_N}`]}
            footLines={V3_STRATA.map((Ni, g) => `ชั้น ${'ABC'[g]}: ${V3_N} × ${Ni}/${N} = ${alloc[g]} ชิ้น`)}
            step={step}
          />
        )}
      />
      <ResponsiveSvg wide={COLUMN} render={(w) => <ClusterSvg w={w} multi={false} />} />
      <ResponsiveSvg wide={COLUMN} render={(w) => <ClusterSvg w={w} multi />} />
    </SvgFigure>
  );
};

/* ========== V4 · M3L2-S01 · AST-M3-005 ========== */
export const v4Numbers = () => {
  const { mean: m, s, n } = PAGE.mcA;
  const t = tInv(0.975, n - 1);
  const me = (t * s) / Math.sqrt(n);
  return { t, me, lo: m - me, hi: m + me };
};
export const AstM3005PointInterval: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v4Numbers();
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure
      caption={caption}
      teachingData={false}
      stepCount={3}
      notes={
        <p>
          ME = t × s/√n = {f3(v.t)} × {PAGE.mcA.s}/√{PAGE.mcA.n} = ±{f2(v.me)} N — บอกระดับความไม่แน่นอนของการประมาณ ไม่ใช่การรับประกันว่าค่าจริงอยู่ในช่วงแน่นอน
        </p>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const [x0, x1] = [118.4, 120.6];
          const sx = (x: number) => 14 + ((x - x0) / (x1 - x0)) * (w - 28);
          const y = 78;
          return (
            <SvgShell w={w} h={120} title="ค่าประมาณจุดเดียวเทียบกับช่วงความเชื่อมั่น 95 เปอร์เซ็นต์ ของแรงดึงเครื่อง A" data={{ lo: v.lo, hi: v.hi }}>
              <line x1={14} x2={w - 14} y1={y} y2={y} stroke="#64748b" />
              {[118.5, 119, 119.5, 120, 120.5].map((t) => (
                <g key={t}>
                  <line x1={sx(t)} x2={sx(t)} y1={y} y2={y + 4} stroke="#64748b" />
                  <text x={sx(t)} y={y + 18} textAnchor="middle" fontSize={FONT} fill="#334155">
                    {t.toFixed(1)}
                  </text>
                </g>
              ))}
              {show(1) && (
                <g data-point={PAGE.mcA.mean}>
                  <circle cx={sx(PAGE.mcA.mean)} cy={y} r="5" fill="#0369a1" />
                  <text x={sx(PAGE.mcA.mean)} y={16} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#0369a1">
                    Point: ค่าเฉลี่ย {f2(PAGE.mcA.mean)} N
                  </text>
                </g>
              )}
              {show(2) && (
                <g>
                  <line x1={sx(v.lo)} x2={sx(v.hi)} y1={y - 14} y2={y - 14} stroke="#d97706" strokeWidth="4" />
                  <line x1={sx(v.lo)} x2={sx(v.lo)} y1={y - 22} y2={y - 6} stroke="#d97706" strokeWidth="2" />
                  <line x1={sx(v.hi)} x2={sx(v.hi)} y1={y - 22} y2={y - 6} stroke="#d97706" strokeWidth="2" />
                  <text x={w / 2} y={36} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#b45309">
                    95% CI [{f2(v.lo)}, {f2(v.hi)}] N
                  </text>
                </g>
              )}
              {show(3) && (
                <text x={w / 2} y={y + 36} textAnchor="middle" fontSize={FONT} fill="#0f172a">
                  ME = ±{f2(v.me)} N (n = {PAGE.mcA.n}, s = {PAGE.mcA.s})
                </text>
              )}
            </SvgShell>
          );
        }}
      />
    </SvgFigure>
  );
};

/* ========== V5 · M3L2-S02 · AST-M3-006 ========== */
export const V5 = { mu: 120, sigma: 1.5, n: 20, runs: 20, seed: 505 };
export const v5Intervals = () => {
  const { gauss } = seeded(V5.seed);
  const t = tInv(0.975, V5.n - 1);
  return Array.from({ length: V5.runs }, () => {
    const x = Array.from({ length: V5.n }, () => V5.mu + V5.sigma * gauss());
    const m = mean(x);
    const me = (t * sd(x)) / Math.sqrt(V5.n);
    return { center: m, lo: m - me, hi: m + me };
  });
};
export const v5Misses = () => v5Intervals().filter((iv) => iv.hi < V5.mu || iv.lo > V5.mu).length;
export const AstM3006CiCoverage: React.FC<VisualProps> = ({ caption, step }) => {
  const ivs = v5Intervals();
  const miss = v5Misses();
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        <p>
          ตัวอย่างการจำลอง 1 รอบ: สุ่ม {V5.runs} ชุด ชุดละ n = {V5.n} จากกระบวนการ μ = {V5.mu}, σ = {V5.sigma} · CI แต่ละแถบ = x̄ ± t(0.975, {V5.n - 1}) ×
          s/√n · พลาด {miss} จาก {V5.runs} แถบ (ระยะยาวคาดว่าพลาดราว 5%)
        </p>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <IntervalBars
            w={w}
            title={`ช่วงความเชื่อมั่น 95 เปอร์เซ็นต์ ${V5.runs} แถบจากการจำลอง พลาดค่าจริง ${miss} แถบ`}
            intervals={ivs}
            mu={V5.mu}
            xDomain={[118.4, 121.6]}
            ticks={[118.5, 119.5, 120.5, 121.5]}
            headLines={['ตัวอย่างการจำลอง 1 รอบ', `พลาด μ ${miss} จาก ${V5.runs} แถบ${miss > 0 ? ' (สีแดง)' : ' (ไม่มีแถบแดง)'}`]}
            step={step}
            data={{ misses: miss, runs: V5.runs }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V6 · M3L2-S03 · AST-M3-007 ========== */
export const V6 = { s: PAGE.mcA.s, nA: 10, nB: 40 };
export const meZ = (n: number) => (normInv(0.975) * V6.s) / Math.sqrt(n);
export const meT = (n: number) => (tInv(0.975, n - 1) * V6.s) / Math.sqrt(n);
export const AstM3007MeVsN: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const a = meZ(V6.nA);
  const b = meZ(V6.nB);
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        <p>
          s ตรึงไว้ {V6.s} N · เส้นทึบใช้ z = 1.96 (ME ∝ 1/√n) · เส้นประใช้ t(n−1) · n {V6.nA} → {V6.nB} (×4): ME {f3(a)} → {f3(b)} = ครึ่งหนึ่งพอดี
        </p>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const L = 36;
          const R = 10;
          const top = 26;
          const base = 160;
          const [n0, n1] = [4, 80];
          const yMax = 1.8;
          const sx = (n: number) => L + ((n - n0) / (n1 - n0)) * (w - L - R);
          const sy = (v: number) => base - (v / yMax) * (base - top);
          const line = (f: (n: number) => number) =>
            Array.from({ length: n1 - n0 + 1 }, (_, i) => n0 + i)
              .filter((n) => n >= 5)
              .map((n) => `${sx(n).toFixed(1)},${sy(f(n)).toFixed(1)}`)
              .join(' ');
          return (
            <SvgShell w={w} h={200} title="กราฟ Margin of Error ลดลงตามขนาดตัวอย่าง n เพิ่ม 4 เท่า ME ลดลงครึ่งหนึ่ง" data={{ meA: a, meB: b }}>
              <text x={4} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                ME (N) เทียบ n
              </text>
              <line x1={L} x2={w - R} y1={base} y2={base} stroke="#64748b" />
              <line x1={L} x2={L} y1={top} y2={base} stroke="#64748b" />
              {[0, 0.5, 1, 1.5].map((v) => (
                <text key={v} x={L - 4} y={sy(v) + 4} textAnchor="end" fontSize={FONT} fill="#334155">
                  {v}
                </text>
              ))}
              {[10, 20, 40, 80].map((n) => (
                <text key={n} x={Math.min(sx(n), w - R - 8)} y={base + 16} textAnchor="middle" fontSize={FONT} fill="#334155">
                  {n}
                </text>
              ))}
              <text x={w - R} y={base + 32} textAnchor="end" fontSize={FONT} fill="#475569">
                ขนาดตัวอย่าง n
              </text>
              {show(1) && <polyline points={line(meZ)} fill="none" stroke="#0369a1" strokeWidth="2.4" />}
              {show(1) && <polyline points={line(meT)} fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="5 4" />}
              {show(2) && (
                <g>
                  <circle cx={sx(V6.nA)} cy={sy(a)} r="5" fill="#d97706" />
                  <text x={sx(V6.nA) + 8} y={sy(a) - 4} fontSize={FONT} fontWeight={700} fill="#b45309">
                    n={V6.nA}: ±{f2(a)}
                  </text>
                </g>
              )}
              {show(3) && (
                <g>
                  <circle cx={sx(V6.nB)} cy={sy(b)} r="5" fill="#e11d48" />
                  <text x={sx(V6.nB)} y={sy(b) - 10} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#be123c">
                    n×4={V6.nB}: ±{f2(b)} (ครึ่ง)
                  </text>
                </g>
              )}
            </SvgShell>
          );
        }}
      />
    </SvgFigure>
  );
};

/* ========== V7 · M3L3-S01 · AST-M3-008 ========== */
export const V7 = { shift: 3 };
export const AstM3008H0H1: React.FC<VisualProps> = ({ caption, step }) => {
  const c = normInv(1 - PAGE.alpha / 2);
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={<p>สองโค้ง σ เท่ากัน (สเกล z) · ค่าวิกฤต = Φ⁻¹(1 − α/2) = {f3(c)} เมื่อ α = {PAGE.alpha} แบบสองด้าน · H₁ เลื่อนไป {V7.shift}σ เป็นตัวอย่าง</p>}
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <DistributionCurve
            w={w}
            title="โค้ง H0 ไม่มีความต่าง เทียบโค้ง H1 มีความต่าง พร้อมค่าวิกฤต"
            xDomain={[-3.6, 6.6]}
            curves={[
              { kind: 'normal', mu: 0, color: '#0369a1', label: 'H₀', step: 1 },
              { kind: 'normal', mu: V7.shift, color: '#be123c', label: 'H₁', dashed: true, step: 2 },
            ]}
            markers={[{ x: c, label: `ค่าวิกฤต ${f2(c)}`, color: '#0f172a', dashed: true, step: 3 }]}
            ticks={[-3, 0, 3, 6]}
            axisLabel="ค่าสถิติ (z)"
            step={step}
            data={{ critical: c }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V8 · M3L3-S02 · AST-M3-009 ========== */
export const v8Numbers = () => {
  const c = normInv(1 - PAGE.alpha / 2);
  return { c, tailLeft: normCdf(-c), tailRight: 1 - normCdf(c) };
};
export const AstM3009AlphaTails: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v8Numbers();
  return (
    <SvgFigure
      caption={caption}
      teachingData={false}
      stepCount={3}
      notes={<p>α รวม = {PAGE.alpha} แบบสองด้าน → หางละ α/2 = {f3(v.tailLeft)} นอก ±{f2(v.c)} ใต้โค้ง H₀ = โอกาสเตือนผิด (False Alarm)</p>}
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <DistributionCurve
            w={w}
            title="หางทั้งสองของโค้ง H0 รวมพื้นที่อัลฟ่า 0.05 หางละ 0.025"
            xDomain={[-4, 4]}
            curves={[{ kind: 'normal', mu: 0, color: '#0369a1', label: 'H₀ จริง', step: 1 }]}
            shades={[
              { curve: 0, from: -6, to: -v.c, color: '#e11d48', label: 'α/2', labelX: -3.1, step: 2, area: v.tailLeft, id: 'alpha-left' },
              { curve: 0, from: v.c, to: 6, color: '#e11d48', label: 'α/2', labelX: 3.1, step: 2, area: v.tailRight, id: 'alpha-right' },
            ]}
            markers={[
              { x: -v.c, label: `−${f2(v.c)}`, color: '#be123c', dashed: true, step: 3 },
              { x: v.c, label: `+${f2(v.c)}`, color: '#be123c', dashed: true, step: 3 },
            ]}
            headLines={[`α/2 = ${f3(v.tailLeft)} ต่อหาง`]}
            ticks={[-3, -1, 0, 1, 3]}
            axisLabel="ค่าสถิติ (z)"
            step={step}
            data={{ alphaTotal: v.tailLeft + v.tailRight }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V9 · M3L3-S03 · AST-M3-010 (full width) ========== */
export const v9Numbers = () => {
  const c = normInv(1 - PAGE.alpha); // one-sided upper test
  const shift = c + normInv(PAGE.powerTarget); // chosen so Power = 0.80
  const beta = normCdf(c, shift, 1);
  const power = 1 - normCdf(c, shift, 1);
  return { c, shift, beta, power, sum: beta + power };
};
export const AstM3010BetaPower: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v9Numbers();
  return (
    <SvgFigure
      caption={caption}
      mode="stacked"
      stepCount={4}
      notes={
        <p>
          ตัวอย่าง: ทดสอบด้านเดียว α = {PAGE.alpha} → ค่าวิกฤต {f3(v.c)} · H₁ เลื่อน {f3(v.shift)}σ (เลือกให้ Power = {f2(v.power)}) · β = พื้นที่ใต้ H₁ ทางซ้ายของค่าวิกฤต ={' '}
          {f3(v.beta)} · Power = พื้นที่ใต้ H₁ ทางขวา = {f3(v.power)} · β + Power = {f3(v.sum)}
        </p>
      }
    >
      <ResponsiveSvg
        wide={STACKED}
        mid={STACKED_MID}
        render={(w) => (
          <DistributionCurve
            w={w}
            title="เบต้าคือพื้นที่ใต้โค้ง H1 ด้านซ้ายของค่าวิกฤต พาวเวอร์คือพื้นที่ใต้โค้ง H1 ด้านขวา"
            xDomain={[-3.5, 6]}
            curves={[
              { kind: 'normal', mu: 0, color: '#0369a1', label: 'H₀', step: 1 },
              { kind: 'normal', mu: v.shift, color: '#be123c', label: 'H₁', step: 1 },
            ]}
            shades={[
              { curve: 1, from: -6, to: v.c, color: '#f59e0b', label: `β = ${f2(v.beta)}`, labelX: v.c - 0.75, step: 3, area: v.beta, id: 'beta' },
              { curve: 1, from: v.c, to: 12, color: '#10b981', label: `Power = ${f2(v.power)}`, labelX: v.shift + 0.6, step: 4, area: v.power, id: 'power' },
            ]}
            markers={[{ x: v.c, label: `ค่าวิกฤต ${f3(v.c)}`, color: '#0f172a', dashed: true, step: 2 }]}
            ticks={[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6]}
            axisLabel="ค่าสถิติ (z) · ทดสอบด้านเดียว"
            plotH={150}
            step={step}
            data={{ critical: v.c, shift: v.shift, beta: v.beta, power: v.power }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V10 · M3L3-S04 · AST-M3-011 ========== */
export const v10Numbers = () => {
  const { t, n } = PAGE.mcA;
  const df = n - 1;
  const tail = tCdf(-Math.abs(t), df);
  return { t, df, tail, p: 2 * tail };
};
export const AstM3011PValue: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v10Numbers();
  return (
    <SvgFigure
      caption={caption}
      teachingData={false}
      stepCount={3}
      notes={
        <p>
          ค่าจาก M3L4-S02: t = {v.t}, df = {v.df} · p-value สองด้าน = พื้นที่สองหาง = 2 × {f4(v.tail)} = {f3(v.p)} ≥ 0.05 → Fail to Reject H₀
        </p>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <DistributionCurve
            w={w}
            title={`พีแวลูสองด้าน คือพื้นที่สองหางของโค้ง t ที่ไกลกว่าค่า t ${v.t}`}
            xDomain={[-4, 4]}
            curves={[{ kind: 't', df: v.df, color: '#0369a1', label: '', step: 1 }]}
            shades={[
              { curve: 0, from: -6, to: -Math.abs(v.t), color: '#8b5cf6', label: 'p/2', labelX: -2.6, step: 2, area: v.tail, id: 'p-left' },
              { curve: 0, from: Math.abs(v.t), to: 6, color: '#8b5cf6', label: 'p/2', labelX: 2.6, step: 2, area: v.tail, id: 'p-right' },
            ]}
            markers={[
              { x: v.t, label: `t = ${v.t}`, color: '#6d28d9', step: 3 },
              { x: -v.t, label: `+${Math.abs(v.t)}`, color: '#6d28d9', dashed: true, step: 3 },
            ]}
            headLines={[`p = ${f3(v.p)} (สองหางรวมกัน)`]}
            ticks={[-3, -1, 0, 1, 3]}
            step={step}
            data={{ p: v.p }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V11 · M3L3-S05 · AST-M3-012 ========== */
export const V11B = { n: 5, sigma: 0.06, diff: 0.05 };
export const v11Numbers = () => {
  const a = PAGE.practical;
  const seA = a.sigma / Math.sqrt(a.n);
  const zA = a.diff / seA;
  const seB = V11B.sigma / Math.sqrt(V11B.n);
  const zB = V11B.diff / seB;
  return { seA, zA, pA: 2 * (1 - normCdf(zA)), seB, zB, pB: 2 * (1 - normCdf(zB)) };
};
export const AstM3012StatVsPractical: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v11Numbers();
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        <>
          <p>
            โค้งคือการกระจายของค่าเฉลี่ย (σ/√n) ภายใต้ H₀ · A (ค่าจากบท): n = 10,000, σ ≈ 0.06 → σ/√n = {f4(v.seA)} mm, ต่าง 0.002 → z = {f2(v.zA)}, p ≈{' '}
            {f3(v.pA)}
          </p>
          <p>
            B (ข้อมูลตัวอย่างเพื่อการสอน): n = {V11B.n}, ต่าง {V11B.diff} mm → σ/√n = {f4(v.seB)}, z = {f2(v.zB)}, p = {f3(v.pB)} — ต่างมากแต่ไม่มีนัยสำคัญ ·
            ต้องดู CI ของความต่างเทียบสเปกเสมอ
          </p>
        </>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <DistributionCurve
            w={w}
            title="แผง A n หนึ่งหมื่น ความต่างเล็กมากแต่มีนัยสำคัญทางสถิติ"
            xDomain={[-0.0026, 0.0026]}
            curves={[{ kind: 'normal', mu: 0, sd: v.seA, color: '#0369a1', label: '', step: 1 }]}
            markers={[{ x: PAGE.practical.diff, label: `ต่าง 0.002 · z ${f2(v.zA)}`, color: '#be123c', step: 2 }]}
            headLines={['A: n = 10,000 → p ≈ 0.001 (มีนัยสำคัญ)']}
            ticks={[-0.002, 0, 0.002]}
            tickFmt={(t) => t.toFixed(3)}
            axisLabel="ค่าเฉลี่ยของความต่าง (mm)"
            plotH={90}
            step={step}
            data={{ z: v.zA, p: v.pA }}
          />
        )}
      />
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <DistributionCurve
            w={w}
            title="แผง B n ห้าชิ้น ความต่างใหญ่แต่ไม่มีนัยสำคัญทางสถิติ"
            xDomain={[-0.09, 0.09]}
            curves={[{ kind: 'normal', mu: 0, sd: v.seB, color: '#0369a1', label: '', step: 1 }]}
            markers={[{ x: V11B.diff, label: `ต่าง ${V11B.diff} · z ${f2(v.zB)}`, color: '#b45309', step: 3 }]}
            headLines={[`B: n = ${V11B.n} → p = ${f3(v.pB)} (ไม่มีนัยสำคัญ)`]}
            ticks={[-0.08, 0, 0.08]}
            tickFmt={(t) => t.toFixed(2)}
            axisLabel="ค่าเฉลี่ยของความต่าง (mm)"
            plotH={90}
            step={step}
            data={{ z: v.zB, p: v.pB }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V12 · M3L4-S01 · AST-M3-013 (full width) ========== */
export const AstM3013TestRoadmap: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} mode="stacked" teachingData={false} stepCount={4}>
    <FlowDiagram
      title="แผนผังเลือกการทดสอบ ตรวจ 3 ด่าน assumption ก่อนเลือก t test หรือ ANOVA"
      step={step}
      nodes={[
        { title: '① Independence', lines: ['ข้อมูลสุ่มอิสระ ไม่ปนกัน'], tone: 'sky', step: 1 },
        { title: '② Normality', lines: ['Anderson-Darling p ≥ 0.05', 'n ใหญ่ CLT ช่วยได้'], tone: 'sky', step: 2 },
        { title: '③ Equal Variance', lines: ["Levene's / F-test p ≥ 0.05", 'ไม่เท่า → Welch'], tone: 'sky', step: 3 },
      ]}
      branchTitle="ผ่านด่านแล้วเลือกการทดสอบ"
      branches={[
        { title: '1 กลุ่ม vs เป้า', lines: ['1-Sample T-Test'], tone: 'emerald', step: 4 },
        { title: '2 กลุ่มอิสระ', lines: ['2-Sample T-Test', '(Welch ถ้าความแปรปรวนไม่เท่า)'], tone: 'emerald', step: 4 },
        { title: '3 กลุ่มขึ้นไป', lines: ['ANOVA → Tukey'], tone: 'emerald', step: 4 },
        { title: 'เบ้มาก (ไม่ Normal)', lines: ['Mann-Whitney / Kruskal-Wallis'], tone: 'amber', step: 4 },
      ]}
    />
  </SvgFigure>
);

/* ========== V13 · M3L4-S02 · AST-M3-014 ========== */
export const v13Numbers = () => {
  const { mean: m, s, n, target, t } = PAGE.mcA;
  const df = n - 1;
  const crit = tInv(0.975, df);
  const tFromRounded = (m - target) / (s / Math.sqrt(n));
  return { df, crit, t, tFromRounded, inside: Math.abs(t) < crit };
};
export const AstM3014OneSampleT: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v13Numbers();
  return (
    <SvgFigure
      caption={caption}
      teachingData={false}
      stepCount={3}
      notes={
        <p>
          โค้ง t (df = {v.df}) · ค่าวิกฤต ±t(0.975, {v.df}) = ±{f3(v.crit)} · t = {v.t} อยู่ในช่วงยอมรับ → Fail to Reject H₀ · หมายเหตุ: คำนวณจากค่าที่ปัดแล้ว
          (119.50, 1.581) ได้ {f3(v.tFromRounded)} บทใช้ {v.t} จากข้อมูลดิบ
        </p>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => (
          <DistributionCurve
            w={w}
            title={`โค้ง t องศาอิสระ ${v.df} ค่าวิกฤตบวกลบ ${f3(v.crit)} และค่าสถิติ ${v.t}`}
            xDomain={[-4, 4]}
            curves={[{ kind: 't', df: v.df, color: '#0369a1', label: '', step: 1 }]}
            shades={[
              { curve: 0, from: -6, to: -v.crit, color: '#e11d48', label: 'ปฏิเสธ', labelX: -3.2, step: 2, id: 'reject-left' },
              { curve: 0, from: v.crit, to: 6, color: '#e11d48', label: 'ปฏิเสธ', labelX: 3.2, step: 2, id: 'reject-right' },
            ]}
            markers={[
              { x: -v.crit, label: `−${f3(v.crit)}`, color: '#be123c', dashed: true, step: 2 },
              { x: v.crit, label: `+${f3(v.crit)}`, color: '#be123c', dashed: true, step: 2 },
              { x: v.t, label: `t = ${v.t}`, color: '#047857', step: 3, row: 1 },
            ]}
            headLines={[`โค้ง t (df = ${v.df})`]}
            ticks={[-3, -1, 0, 1, 3]}
            step={step}
            data={{ critical: v.crit, t: v.t }}
          />
        )}
      />
    </SvgFigure>
  );
};

/* ========== V14 · M3L4-S03 · AST-M3-015 ========== */
export const V14_A = [10.2, 10.6, 9.9, 10.4, 10.1, 10.7, 10.3, 10.0];
export const V14_B = [10.9, 11.2, 10.6, 11.0, 10.8, 11.3, 10.7, 11.1];
export const V14_BEFORE = [9.8, 10.6, 10.1, 11.0, 10.4, 9.6, 10.8, 10.2];
export const V14_AFTER = [10.1, 10.9, 10.3, 11.4, 10.6, 9.9, 11.1, 10.5];
export const AstM3015IndependentPaired: React.FC<VisualProps> = ({ caption, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const d = V14_AFTER.map((a, i) => a - V14_BEFORE[i]);
  return (
    <SvgFigure
      caption={caption}
      stepCount={3}
      notes={
        <p>
          (ก) ชิ้นงานคนละชุด เทียบค่าเฉลี่ย 2 กลุ่ม: {f2(mean(V14_A))} vs {f2(mean(V14_B))} · (ข) ชิ้นเดิมวัดก่อน/หลัง ใช้ผลต่างรายคู่ dᵢ: d̄ = {f2(mean(d))} — ตัดความต่างระหว่างชิ้นออก
        </p>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const top = 26;
          const base = 140;
          const [y0, y1] = [9.4, 11.6];
          const sy = (v: number) => base - ((v - y0) / (y1 - y0)) * (base - top);
          const half = w / 2;
          return (
            <SvgShell w={w} h={186} title="แผงซ้าย สองกลุ่มอิสระ แผงขวา วัดชิ้นเดิมก่อนและหลังเป็นคู่">
              <text x={4} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                (ก) Independent
              </text>
              <text x={half + 4} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                (ข) Paired
              </text>
              <line x1={half} x2={half} y1={top} y2={base + 26} stroke="#cbd5e1" />
              {show(1) &&
                [V14_A, V14_B].map((g, gi) => {
                  const cx = half * (gi === 0 ? 0.3 : 0.72);
                  return (
                    <g key={gi}>
                      {g.map((v, i) => (
                        <circle key={i} cx={cx + ((i % 2) * 2 - 1) * 5} cy={sy(v)} r="4" fill={gi ? '#be123c' : '#0369a1'} />
                      ))}
                      <line x1={cx - 16} x2={cx + 16} y1={sy(mean(g))} y2={sy(mean(g))} stroke="#0f172a" strokeWidth="2" />
                      <text x={cx} y={base + 18} textAnchor="middle" fontSize={FONT} fill="#334155">
                        {gi ? 'เครื่อง B' : 'เครื่อง A'}
                      </text>
                    </g>
                  );
                })}
              {show(2) &&
                V14_BEFORE.map((b, i) => {
                  const xa = half + half * 0.28;
                  const xb = half + half * 0.74;
                  return (
                    <g key={i} data-pair={i}>
                      <line x1={xa} x2={xb} y1={sy(b)} y2={sy(V14_AFTER[i])} stroke="#94a3b8" strokeWidth="1.4" />
                      <circle cx={xa} cy={sy(b)} r="3.6" fill="#0369a1" />
                      <circle cx={xb} cy={sy(V14_AFTER[i])} r="3.6" fill="#d97706" />
                    </g>
                  );
                })}
              {show(2) && (
                <>
                  <text x={half + half * 0.28} y={base + 18} textAnchor="middle" fontSize={FONT} fill="#334155">
                    ก่อน
                  </text>
                  <text x={half + half * 0.74} y={base + 18} textAnchor="middle" fontSize={FONT} fill="#334155">
                    หลัง
                  </text>
                </>
              )}
              {show(3) && (
                <text x={w - 4} y={base + 34} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#b45309">
                  ผลต่างเฉลี่ย {f2(mean(d))}
                </text>
              )}
            </SvgShell>
          );
        }}
      />
    </SvgFigure>
  );
};

/* ========== V15 · M3L4-S04 · AST-M3-016 (full width) ========== */
export const V15_GROUPS = [
  [10.02, 10.05, 9.98, 10.01, 10.04],
  [10.06, 10.09, 10.03, 10.08, 10.05],
  [9.99, 10.02, 10.0, 9.97, 10.03],
  [10.04, 10.01, 10.06, 10.03, 10.02],
];
export const v15Anova = () => {
  const all = V15_GROUPS.flat();
  const grand = mean(all);
  const means = V15_GROUPS.map(mean);
  const ssb = V15_GROUPS.reduce((s, g, i) => s + g.length * (means[i] - grand) ** 2, 0);
  const ssw = V15_GROUPS.reduce((s, g, i) => s + g.reduce((t, v) => t + (v - means[i]) ** 2, 0), 0);
  const dfb = V15_GROUPS.length - 1;
  const dfw = all.length - V15_GROUPS.length;
  const msb = ssb / dfb;
  const msw = ssw / dfw;
  const F = msb / msw;
  return { grand, means, ssb, ssw, dfb, dfw, msb, msw, F, p: 1 - fCdf(F, dfb, dfw), familywise: 1 - 0.95 ** 6 };
};
export const AstM3016Anova: React.FC<VisualProps> = ({ caption, step }) => {
  const a = v15Anova();
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure caption={caption} mode="stacked" stepCount={4}>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <ResponsiveSvg
            wide={560}
            mid={STACKED_MID}
            render={(w) => {
              const L = 46;
              const top = 22;
              const base = 170;
              const [y0, y1] = [9.95, 10.11];
              const sy = (v: number) => base - ((v - y0) / (y1 - y0)) * (base - top);
              const gx = (i: number) => L + ((i + 0.5) / 4) * (w - L - 10);
              return (
                <SvgShell w={w} h={214} title="ข้อมูล 4 คาวิตี้ ความแปรปรวนระหว่างกลุ่มเทียบภายในกลุ่ม" data={{ F: a.F }}>
                  <text x={4} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                    ค่าที่วัดได้ (mm) แยก Cavity
                  </text>
                  {[9.96, 10.0, 10.04, 10.08].map((v) => (
                    <text key={v} x={L - 4} y={sy(v) + 4} textAnchor="end" fontSize={FONT} fill="#334155">
                      {v.toFixed(2)}
                    </text>
                  ))}
                  {show(3) && (
                    <g>
                      <line x1={L} x2={w - 10} y1={sy(a.grand)} y2={sy(a.grand)} stroke="#059669" strokeWidth="1.8" strokeDasharray="6 3" />
                      <text x={w - 4} y={base + 36} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#047857">
                        - - ค่าเฉลี่ยรวม {f3(a.grand)}
                      </text>
                    </g>
                  )}
                  {V15_GROUPS.map((g, i) => (
                    <g key={i}>
                      {show(1) &&
                        g.map((v, j) => <circle key={j} cx={gx(i) + (j - 2) * 6} cy={sy(v)} r="4" fill="#0369a1" fillOpacity="0.8" />)}
                      {show(2) && (
                        <>
                          <line x1={gx(i) - 22} x2={gx(i) + 22} y1={sy(a.means[i])} y2={sy(a.means[i])} stroke="#be123c" strokeWidth="2.4" />
                          {show(3) && <line x1={gx(i)} x2={gx(i)} y1={sy(a.means[i])} y2={sy(a.grand)} stroke="#d97706" strokeWidth="2" />}
                        </>
                      )}
                      <text x={gx(i)} y={base + 18} textAnchor="middle" fontSize={FONT} fill="#334155">
                        Cavity {i + 1}
                      </text>
                    </g>
                  ))}
                </SvgShell>
              );
            }}
          />
        </div>
        {show(4) && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs sm:text-sm lg:col-span-4">
            <div className="mb-1 font-bold text-slate-800">ตาราง ANOVA (คำนวณจากข้อมูลตัวอย่าง)</div>
            <table className="w-full text-center font-mono">
              <thead>
                <tr className="border-b border-slate-300">
                  <th className="py-1 text-left">ที่มา</th>
                  <th>df</th>
                  <th>MS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-1 text-left">Between</td>
                  <td>{a.dfb}</td>
                  <td>{a.msb.toFixed(6)}</td>
                </tr>
                <tr>
                  <td className="py-1 text-left">Within</td>
                  <td>{a.dfw}</td>
                  <td>{a.msw.toFixed(6)}</td>
                </tr>
              </tbody>
            </table>
            <div className="mt-2 leading-relaxed">
              F = MS<sub>between</sub> / MS<sub>within</sub> = <b>{f2(a.F)}</b>
              <br />
              p = {f4(a.p)} (ตัวอย่าง) {a.p < 0.05 ? '< 0.05 → มีอย่างน้อย 1 คู่ต่าง' : '≥ 0.05'}
              <br />
              ถ้าทำ t-test 6 คู่: 1 − 0.95⁶ = {(a.familywise * 100).toFixed(1)}%
            </div>
          </div>
        )}
      </div>
    </SvgFigure>
  );
};

/* ========== V16 · M3L4-S07 · AST-M3-017 ========== */
export const v16Numbers = () => {
  const { s: s1, n: n1 } = PAGE.mcA;
  const { s: s2, n: n2 } = PAGE.mcB;
  const se = Math.sqrt(s1 ** 2 / n1 + s2 ** 2 / n2);
  const diff = PAGE.mcB.mean - PAGE.mcA.mean;
  const df = n1 + n2 - 2;
  const tcrit = tInv(0.975, df);
  return { se, diff, df, t: diff / se, tcrit, lo: diff - tcrit * se, hi: diff + tcrit * se };
};
export const AstM3017WorkshopSolution: React.FC<VisualProps> = ({ caption, step }) => {
  const v = v16Numbers();
  const show = (k: number) => step === undefined || step >= k;
  return (
    <SvgFigure
      caption={caption}
      teachingData={false}
      stepCount={3}
      notes={
        <p>
          SE = √({PAGE.mcA.s}²/{PAGE.mcA.n} + {PAGE.mcB.s}²/{PAGE.mcB.n}) = {f4(v.se)} · t = {f2(v.diff)} / {f4(v.se)} = {f2(v.t)} · df = {v.df} · CI = {f2(v.diff)} ±{' '}
          {f3(v.tcrit)} × {f4(v.se)} = [{f3(v.lo)}, {f3(v.hi)}] N
        </p>
      }
    >
      <ResponsiveSvg
        wide={COLUMN}
        render={(w) => {
          const [x0, x1] = [-1, 7.5];
          const sx = (x: number) => 14 + ((x - x0) / (x1 - x0)) * (w - 28);
          const y = 92;
          return (
            <SvgShell w={w} h={140} title="ช่วงความเชื่อมั่น 95 เปอร์เซ็นต์ ของผลต่างแรงดึงเครื่อง B ลบ A ไม่คร่อมศูนย์" data={{ lo: v.lo, hi: v.hi, t: v.t }}>
              <text x={4} y={14} fontSize={FONT} fontWeight={700} fill="#0f172a">
                ผลต่าง MC-B − MC-A (N)
              </text>
              <line x1={14} x2={w - 14} y1={y} y2={y} stroke="#64748b" />
              {[0, 2, 4, 6].map((t) => (
                <text key={t} x={sx(t)} y={y + 18} textAnchor="middle" fontSize={FONT} fill="#334155">
                  {t}
                </text>
              ))}
              {show(1) && (
                <g>
                  <line x1={sx(0)} x2={sx(0)} y1={26} y2={y} stroke="#64748b" strokeDasharray="4 3" />
                  <text x={sx(0) + 4} y={36} fontSize={FONT} fill="#475569">
                    0 = ไม่ต่าง
                  </text>
                </g>
              )}
              {show(2) && (
                <g>
                  <line x1={sx(v.lo)} x2={sx(v.hi)} y1={y - 16} y2={y - 16} stroke="#059669" strokeWidth="4" />
                  <circle cx={sx(v.diff)} cy={y - 16} r="5" fill="#047857" />
                  <text x={sx(v.diff)} y={y - 30} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#047857">
                    +{f2(v.diff)} [{f3(v.lo)}, {f3(v.hi)}]
                  </text>
                </g>
              )}
              {show(3) && (
                <text x={w / 2} y={y + 38} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#0f172a">
                  t = {f2(v.t)} · df = {v.df} · p &lt; 0.0001 → Reject H₀
                </text>
              )}
            </SvgShell>
          );
        }}
      />
    </SvgFigure>
  );
};

/* ========== V17 · M3L4-S08 · AST-M3-018 ========== */
export const AstM3018Bridge: React.FC<VisualProps> = ({ caption, step }) => (
  <SvgFigure caption={caption} teachingData={false} stepCount={5} mode="stacked">
    <div className="[&_svg]:!h-3">
    <FlowDiagram
      title="แผนที่สรุป Module 3 สี่ขั้นตอน เชื่อมต่อไป Module 4 Process Capability"
      step={step}
      nodes={[
        { title: '1. Sample Strategy', lines: ['Random · Stratified'], tone: 'sky', step: 1 },
        { title: '2. CI / ME', lines: ['ช่วงความเชื่อมั่น'], tone: 'sky', step: 2 },
        { title: '3. Assumptions + Test', lines: ['H₀/H₁ · p-value'], tone: 'sky', step: 3 },
        { title: '4. Practical Action', lines: ['เทียบสเปก แล้วลงมือ'], tone: 'amber', step: 4 },
        { title: 'Module 4: Process Capability', lines: ['Cp · Cpk · Pp · Ppk'], tone: 'emerald', step: 5 },
      ]}
    />
    </div>
  </SvgFigure>
);

/* ---------- step cues for narration_beats.json (index = step − 1) ---------- */
export const M3_STEP_CUES: Record<string, string[]> = {
  'M3L1-S01': ['ตารางประชากรปรากฏ', 'ไฮไลต์ชิ้นที่สุ่มได้', 'ค่า μ, x̄ และ sampling error'],
  'M3L1-S02': ['ตารางชิ้นงาน 2 แผง', 'ไฮไลต์ชิ้นที่ถูกหยิบ (random / ทุก k)', 'คำเตือนรอบแกว่ง'],
  'M3L1-S03': ['แบ่งสีตามชั้น', 'ไฮไลต์ชิ้นที่สุ่มในแต่ละชั้น', 'จำนวนตามสัดส่วน'],
  'M3L2-S01': ['จุด x̄ = 119.50', 'แถบ 95% CI', 'ค่า ME'],
  'M3L2-S02': ['แถบ CI 20 แถบ', 'เส้น μ จริง', 'แถบที่พลาด (ถ้ามี) เป็นสีแดง'],
  'M3L2-S03': ['เส้น ME เทียบ n', 'จุด n = 10', 'จุด n × 4 → ME ครึ่ง'],
  'M3L3-S01': ['โค้ง H₀', 'โค้ง H₁', 'ค่าวิกฤต'],
  'M3L3-S02': ['โค้ง H₀', 'หาง α/2 สองข้าง', 'ค่าวิกฤต ±1.96'],
  'M3L3-S03': ['โค้ง H₀ และ H₁', 'ค่าวิกฤต', 'พื้นที่ β ใต้ H₁ ซ้าย', 'พื้นที่ Power ใต้ H₁ ขวา'],
  'M3L3-S04': ['โค้ง t', 'พื้นที่สองหาง', 'ค่า t = −1.415'],
  'M3L3-S05': ['โค้งการกระจายของค่าเฉลี่ย', 'แผง A z = 3.33', 'แผง B z ต่ำ'],
  'M3L4-S01': ['ด่าน Independence', 'ด่าน Normality', 'ด่าน Equal Variance', 'กล่องเลือกการทดสอบ'],
  'M3L4-S02': ['โค้ง t df = 19', 'เขตปฏิเสธ ±2.093', 'ค่า t = −1.415'],
  'M3L4-S03': ['แผงสองกลุ่มอิสระ', 'แผงจับคู่ก่อน/หลัง', 'ค่า d̄'],
  'M3L4-S04': ['จุดข้อมูล 4 Cavity', 'ค่าเฉลี่ยแต่ละกลุ่ม', 'ค่าเฉลี่ยรวม + ระยะระหว่างกลุ่ม', 'ตาราง ANOVA และ F'],
  'M3L4-S07': ['เส้นศูนย์', 'ผลต่าง + CI', 't, df, p'],
  'M3L4-S08': ['Sample Strategy', 'CI / ME', 'Assumptions + Test', 'Practical Action', 'Module 4'],
};

/* ========== REVIEW-2026-12-06 add.1 · M3L4-S01 · AST-M3-019 — Statistical test selection roadmap ========== */
export const M3019_PARAMETRIC: [string, string][] = [
  ['1 กลุ่ม เทียบค่ามาตรฐาน', 'One-sample t'],
  ['2 กลุ่มอิสระ', 'Independent t'],
  ['2 กลุ่มจับคู่', 'Paired t'],
  ['3+ กลุ่มอิสระ', 'One-way ANOVA'],
  ['3+ กลุ่มวัดซ้ำ', 'Repeated Measures ANOVA'],
];
export const M3019_NONPARAMETRIC: [string, string][] = [
  ['1 กลุ่ม / 2 กลุ่มวัดซ้ำ', 'Wilcoxon Signed-Rank'],
  ['2 กลุ่มอิสระ', 'Mann-Whitney U'],
  ['3+ กลุ่มอิสระ', 'Kruskal-Wallis'],
  ['3+ กลุ่มวัดซ้ำ', 'Friedman Test'],
];
const RmRow: React.FC<{ when: string; test: string; tone: 'p' | 'n' }> = ({ when, test, tone }) => (
  <li className="flex items-baseline justify-between gap-2 rounded-md border px-2 py-1 text-xs sm:text-sm" style={{ borderColor: tone === 'p' ? '#7dd3fc' : '#fcd34d', background: tone === 'p' ? '#f0f9ff' : '#fffbeb' }}>
    <span className="text-slate-700">{when}</span>
    <span className="shrink-0 font-bold text-slate-900">→ {test}</span>
  </li>
);
export const AstM3019TestRoadmap: React.FC<VisualProps> = ({ caption }) => (
  <SvgFigure caption={caption} teachingData={false} mode="stacked">
    <div role="group" aria-label="แผนผังเลือกการทดสอบทางสถิติ: กิ่งเปรียบเทียบความแตกต่าง และกิ่งหาความสัมพันธ์" data-roadmap="m3-019" className="space-y-2">
      <div className="rounded-lg bg-white px-3 py-1.5 text-center text-sm font-bold text-slate-900">1. วัตถุประสงค์การวิเคราะห์</div>
      <div className="grid gap-3 md:grid-cols-2">
        <section className="space-y-2 rounded-lg border border-sky-300 bg-white p-2.5" data-branch="compare">
          <h4 className="text-sm font-bold text-sky-800">เปรียบเทียบความแตกต่าง / ค่าเฉลี่ย</h4>
          <div className="text-xs font-bold text-slate-700 sm:text-sm">2. ชนิดข้อมูล</div>
          <div className="rounded-md border border-violet-300 bg-violet-50 px-2 py-1 text-xs sm:text-sm">
            <b>Categorical</b> → <b>Chi-square Test</b> <span className="text-slate-600">(ตัวอย่างน้อย → Fisher&apos;s Exact)</span>
          </div>
          <div className="rounded-md border border-emerald-300 bg-emerald-50 px-2 py-1 text-xs sm:text-sm">
            <b>Continuous</b> → 3. แจกแจงปกติไหม? <span className="text-slate-600">(Shapiro-Wilk / KS)</span>
          </div>
          <div>
            <div className="mb-1 text-xs font-bold text-sky-800 sm:text-sm">ปกติ → Parametric</div>
            <ul className="space-y-1">{M3019_PARAMETRIC.map(([w, t]) => <RmRow key={t} when={w} test={t} tone="p" />)}</ul>
          </div>
          <div>
            <div className="mb-1 text-xs font-bold text-amber-800 sm:text-sm">ไม่ปกติ → Non-parametric</div>
            <ul className="space-y-1">{M3019_NONPARAMETRIC.map(([w, t]) => <RmRow key={t} when={w} test={t} tone="n" />)}</ul>
          </div>
        </section>
        <section className="space-y-2 rounded-lg border border-emerald-300 bg-white p-2.5" data-branch="relate">
          <h4 className="text-sm font-bold text-emerald-800">หาความสัมพันธ์ / ทำนายผล</h4>
          <ul className="space-y-1">
            <RmRow when="ข้อมูลแจกแจงปกติ" test="Pearson Correlation (r)" tone="p" />
            <RmRow when="ไม่ปกติ / เชิงอันดับ" test="Spearman's Rank Correlation" tone="n" />
            <RmRow when="ตัวแปรตาม (Y) เป็น categorical" test="Logistic Regression" tone="p" />
            <RmRow when="ตัวแปรตาม (Y) เป็น continuous" test="Linear Regression" tone="p" />
          </ul>
        </section>
      </div>
      <p className="rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-900 sm:text-sm">2 กลุ่มที่ความแปรปรวนต่างกัน ใช้ Welch t-test (ตรวจด้วย Levene&apos;s Test)</p>
      <p className="text-xs font-semibold text-slate-600 sm:text-sm" data-source>ที่มา: statistical_roadmap.png (Statistical_Handbook)</p>
    </div>
  </SvgFigure>
);
