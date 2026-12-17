import React, { useMemo, useState } from 'react';
import { getProgressStore } from '../../lib/storage';
import { uiT } from '../../lib/uiI18n';

export interface WorkshopProps {
  rows: Record<string, string>[];
}

function awardM10Score(lesson: 'L1' | 'L2' | 'L3' | 'L4') {
  const store = getProgressStore('M10');
  const cur = store.load();
  const scores = cur.var_lesson_scores ?? {};
  store.save({
    var_lesson_scores: {
      ...scores,
      [lesson]: Math.max(scores[lesson] ?? 0, 15),
    },
  });
}

function num(v: string | undefined): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

interface MiniChartPoint {
  id: string;
  value: number;
  ucl?: number;
  lcl?: number;
}

function MiniSpcChart({
  title,
  points,
  cl,
  ucl,
  lcl,
  selectedIds,
  onToggle,
  decimals = 4,
}: {
  title: string;
  points: MiniChartPoint[];
  cl: number;
  ucl?: number;
  lcl?: number;
  selectedIds: string[];
  onToggle: (id: string) => void;
  decimals?: number;
}) {
  const w = 520;
  const h = 150;
  const padL = 48;
  const padR = 14;
  const padT = 16;
  const padB = 24;

  const vals = points.map((p) => p.value);
  if (ucl !== undefined) vals.push(ucl);
  if (lcl !== undefined) vals.push(lcl);
  points.forEach((p) => {
    if (p.ucl !== undefined) vals.push(p.ucl);
    if (p.lcl !== undefined) vals.push(p.lcl);
  });
  vals.push(cl);

  const minV = Math.min(...vals);
  const maxV = Math.max(...vals);
  const span = maxV - minV || 1;
  const yMin = minV - span * 0.12;
  const yMax = maxV + span * 0.12;

  const xFor = (idx: number) =>
    points.length <= 1 ? padL : padL + (idx / (points.length - 1)) * (w - padL - padR);
  const yFor = (val: number) => padT + ((yMax - val) / (yMax - yMin)) * (h - padT - padB);

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${xFor(i).toFixed(1)},${yFor(p.value).toFixed(1)}`)
    .join(' ');

  const staircasePath = (key: 'ucl' | 'lcl') => {
    const segs: string[] = [];
    points.forEach((p, i) => {
      const v = p[key];
      if (v === undefined) return;
      const x = xFor(i);
      const y = yFor(v);
      if (segs.length === 0) segs.push(`M${x.toFixed(1)},${y.toFixed(1)}`);
      else segs.push(`H${x.toFixed(1)} V${y.toFixed(1)}`);
    });
    return segs.join(' ');
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-2">
      <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-800">
        <span>{title}</span>
        <span className="font-mono text-[11px] text-slate-500">
          CL {cl.toFixed(decimals)}
          {ucl !== undefined ? ` · UCL ${ucl.toFixed(decimals)}` : ''}
          {lcl !== undefined ? ` · LCL ${lcl.toFixed(decimals)}` : ''}
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-full h-auto" role="img" aria-label={title}>
        <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#0f172a" strokeWidth="1" />
        <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#0f172a" strokeWidth="1" />
        <line x1={padL} y1={yFor(cl)} x2={w - padR} y2={yFor(cl)} stroke="#16a34a" strokeWidth="1.5" />
        {ucl !== undefined && (
          <line
            x1={padL}
            y1={yFor(ucl)}
            x2={w - padR}
            y2={yFor(ucl)}
            stroke="#dc2626"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        )}
        {lcl !== undefined && (
          <line
            x1={padL}
            y1={yFor(lcl)}
            x2={w - padR}
            y2={yFor(lcl)}
            stroke="#dc2626"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        )}
        {ucl === undefined && points.some((p) => p.ucl !== undefined) && (
          <path d={staircasePath('ucl')} fill="none" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="4 3" />
        )}
        <path d={linePath} fill="none" stroke="#0284c7" strokeWidth="1.5" />
        {points.map((p, i) => {
          const cx = xFor(i);
          const cy = yFor(p.value);
          const isSel = selectedIds.includes(p.id);
          const u = p.ucl ?? ucl;
          const l = p.lcl ?? lcl;
          const isOoc = (u !== undefined && p.value > u) || (l !== undefined && p.value < l);
          return (
            <circle
              key={p.id}
              cx={cx}
              cy={cy}
              r={isSel ? 5.5 : 4}
              fill={isSel ? '#f59e0b' : isOoc ? '#dc2626' : '#0284c7'}
              stroke="#ffffff"
              strokeWidth="1"
            />
          );
        })}
      </svg>
      <div className="mt-1.5 flex flex-wrap gap-1">
        {points.map((p) => {
          const isSel = selectedIds.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onToggle(p.id)}
              aria-label={uiT('เลือกจุด {0} ค่า {1}', p.id, p.value.toFixed(decimals))}
              className={`rounded px-1.5 py-0.5 text-[10px] font-mono font-semibold border transition ${
                isSel
                  ? 'bg-amber-500 text-slate-950 border-amber-600'
                  : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {p.id}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Case 1: M10L1-S05 (X̄-R + Cpk, L1) ─── */
export const Case1MachiningDashboard: React.FC<WorkshopProps> = ({ rows }) => {
  const stats = useMemo(() => {
    const phase1 = rows.slice(0, 15);
    const xbars = phase1.map((r) => num(r.Xbar_mm));
    const ranges = phase1.map((r) => num(r.Range_mm));
    const xDoubleBar = xbars.reduce((a, b) => a + b, 0) / (xbars.length || 1);
    const rBar = ranges.reduce((a, b) => a + b, 0) / (ranges.length || 1);
    const A2 = 0.577;
    const D4 = 2.114;
    const xUcl = xDoubleBar + A2 * rBar;
    const xLcl = xDoubleBar - A2 * rBar;
    const rUcl = D4 * rBar;

    const allX = rows.flatMap((r) => [num(r.X1), num(r.X2), num(r.X3), num(r.X4), num(r.X5)]);
    const meanAll = allX.reduce((a, b) => a + b, 0) / (allX.length || 1);
    const sdOverall = Math.sqrt(
      allX.reduce((a, b) => a + (b - meanAll) ** 2, 0) / Math.max(allX.length - 1, 1),
    );
    const cp = (30.05 - 29.95) / (6 * (sdOverall || 1));
    const cpk = Math.min((30.05 - meanAll) / (3 * (sdOverall || 1)), (meanAll - 29.95) / (3 * (sdOverall || 1)));

    const xPoints: MiniChartPoint[] = rows.map((r) => ({ id: r.Subgroup_ID, value: num(r.Xbar_mm) }));
    const rPoints: MiniChartPoint[] = rows.map((r) => ({ id: r.Subgroup_ID, value: num(r.Range_mm) }));
    const oocIds = xPoints.filter((p) => p.value > xUcl || p.value < xLcl).map((p) => p.id);

    return { xDoubleBar, rBar, xUcl, xLcl, rUcl, cp, cpk, sdOverall, xPoints, rPoints, oocIds };
  }, [rows]);

  const [selectedOoc, setSelectedOoc] = useState<string[]>([]);
  const [stmtChoice, setStmtChoice] = useState<number | null>(null);
  const [ocapChoice, setOcapChoice] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const togglePoint = (id: string) => {
    setSelectedOoc((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleCheck = () => {
    const oocMatch =
      selectedOoc.length === stats.oocIds.length && stats.oocIds.every((id) => selectedOoc.includes(id));
    if (!oocMatch) {
      setFeedback(uiT('ยังคลิกจุด OOC บนกราฟ X̄ ไม่ครบ (ตรวจ 5 จุดที่เกิน UCL: SG-16 ถึง SG-20)'));
      return;
    }
    if (stmtChoice !== 0) {
      setFeedback(uiT('ข้อสรุปยังไม่ถูกต้อง: ต้องกำจัด Special Cause และทำให้เสถียรก่อนจึงใช้ Cp/Cpk(AIAG) ตัดสินได้'));
      return;
    }
    if (ocapChoice !== 0) {
      setFeedback(uiT('มาตรการ OCAP ยังไม่ตรง: แนวโน้มไต่ขึ้นต้องหยุด/กักของ ตรวจ 100% และตรวจมีดกลึงพร้อมชดเชย offset'));
      return;
    }
    awardM10Score('L1');
    setPassed(true);
    setFeedback(uiT('ผ่านครบทั้ง 3 ขั้น! บันทึกคะแนน +15 pts แล้ว'));
  };

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-extrabold text-sky-800">
          {uiT('Case 1: Machining X̄-R + Cpk(AIAG) (สเปก 30.000 ± 0.050 mm)')}
        </span>
        <span className="rounded bg-sky-100 px-2 py-0.5 font-semibold text-sky-800">
          {uiT('ลิมิตคำนวณจาก 15 subgroup แรก (Phase I) · A2=0.577, D4=2.114')}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
        <MiniSpcChart
          title={uiT('X̄ Chart (คลิกจุดที่หลุด UCL)')}
          points={stats.xPoints}
          cl={stats.xDoubleBar}
          ucl={stats.xUcl}
          lcl={stats.xLcl}
          selectedIds={selectedOoc}
          onToggle={togglePoint}
          decimals={4}
        />
        <MiniSpcChart
          title={uiT('R Chart (ไม่มีจุด OOC)')}
          points={stats.rPoints}
          cl={stats.rBar}
          ucl={stats.rUcl}
          selectedIds={[]}
          onToggle={() => {}}
          decimals={4}
        />
      </div>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 text-xs">
        <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-1.5">
          <div className="font-bold">{uiT('1. ข้อสรุปใดถูกต้อง?')}</div>
          {[
            uiT('ต้องกำจัด Special Cause (SG-16…20) และทำให้เสถียรก่อน จึงใช้ Cp/Cpk(AIAG) ตัดสินได้'),
            uiT('Cpk(AIAG) คำนวณได้แล้ว ปล่อยผ่านได้เลย'),
            uiT('Cp/Cpk(AIAG) ต่ำกว่า 1.67 จึงต้องปรับเครื่อง'),
            uiT('ใช้ Cpk(JEDEC) แทน Cp/Cpk(AIAG) ได้ทันที'),
          ].map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStmtChoice(idx)}
              className={`block w-full rounded border px-2 py-1 text-left transition ${
                stmtChoice === idx ? 'border-sky-600 bg-sky-50 font-semibold' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-1.5">
          <div className="font-bold">{uiT('2. มาตรการ OCAP ที่เหมาะสมคือข้อใด?')}</div>
          {[
            uiT('หยุด/กักของ ตรวจ 100% และตรวจมีดกลึงพร้อมชดเชย offset (แนวโน้มไต่ขึ้น)'),
            uiT('เพิ่มความถี่การสุ่มอย่างเดียว'),
            uiT('ลด n จาก 5 เป็น 3'),
            uiT('ปล่อยไปเพราะค่ายังอยู่ในสเปก'),
          ].map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setOcapChoice(idx)}
              className={`block w-full rounded border px-2 py-1 text-left transition ${
                ocapChoice === idx ? 'border-sky-600 bg-sky-50 font-semibold' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheck}
          className="rounded-lg bg-sky-600 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-sky-500 transition"
        >
          {uiT('ตรวจคำตอบ Case 1')}
        </button>
        {feedback && (
          <span className={`text-xs font-semibold ${passed ? 'text-emerald-700' : 'text-amber-700'}`}>
            {feedback}
          </span>
        )}
      </div>

      {passed && (
        <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5 text-xs text-emerald-900">
          {uiT(
            'ค่าอ้างอิงเท่านั้น (ยังไม่เสถียร ห้ามใช้ตัดสิน): Cp = {0} · Cpk(AIAG) = {1} (overall SD = {2}) · +15 pts',
            stats.cp.toFixed(2),
            stats.cpk.toFixed(2),
            stats.sdOverall.toFixed(4),
          )}
        </div>
      )}
    </div>
  );
};

/* ─── Case 2: M10L2-S04 (I-MR Torque + PLC Interlock, L2) ─── */
export const Case2AssemblyDashboard: React.FC<WorkshopProps> = ({ rows }) => {
  const stats = useMemo(() => {
    const phase1 = rows.slice(0, 20);
    const iVals = phase1.map((r) => num(r.Torque_Nm));
    const mrVals = phase1.slice(1).map((r) => num(r.MR_Nm));
    const iBar = iVals.reduce((a, b) => a + b, 0) / (iVals.length || 1);
    const mrBar = mrVals.reduce((a, b) => a + b, 0) / (mrVals.length || 1);
    const iUcl = iBar + 2.66 * mrBar;
    const iLcl = iBar - 2.66 * mrBar;
    const mrUcl = 3.267 * mrBar;

    const iPoints: MiniChartPoint[] = rows.map((r) => ({ id: r.Sample_ID, value: num(r.Torque_Nm) }));
    const mrPoints: MiniChartPoint[] = rows
      .filter((r) => r.MR_Nm !== undefined && r.MR_Nm.trim() !== '')
      .map((r) => ({ id: r.Sample_ID, value: num(r.MR_Nm) }));

    const iOoc = iPoints.filter((p) => p.value > iUcl || p.value < iLcl).map((p) => p.id);
    const mrOoc = mrPoints.filter((p) => p.value > mrUcl).map((p) => p.id);

    return { iBar, mrBar, iUcl, iLcl, mrUcl, iPoints, mrPoints, iOoc, mrOoc };
  }, [rows]);

  const [selI, setSelI] = useState<string[]>([]);
  const [selMr, setSelMr] = useState<string[]>([]);
  const [interlock, setInterlock] = useState<string>('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const toggleI = (id: string) => setSelI((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const toggleMr = (id: string) => setSelMr((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const handleConfirm = () => {
    const iOk = selI.length === stats.iOoc.length && stats.iOoc.every((id) => selI.includes(id));
    if (!iOk) {
      setFeedback(uiT('ขั้นที่ 1 ยังไม่ถูก: คลิกจุดที่ต่ำกว่า LCL บน I Chart (PT-21 ถึง PT-25)'));
      return;
    }
    const mrOk = selMr.length === stats.mrOoc.length && stats.mrOoc.every((id) => selMr.includes(id));
    if (!mrOk) {
      setFeedback(uiT('ขั้นที่ 2 ยังไม่ถูก: คลิกจุดที่ MR กระโดดเกิน UCL บน MR Chart (PT-21)'));
      return;
    }
    if (interlock !== 'LCL') {
      setFeedback(uiT('ขั้นที่ 3 ยังไม่ถูก: LSL 22.0 ช้าเกินไป เพราะกระบวนการหลุดการควบคุมตั้งแต่ก่อนถึงสเปก ต้องตั้งที่ I LCL 24.19'));
      return;
    }
    awardM10Score('L2');
    setPassed(true);
    setFeedback(uiT('ยืนยัน PLC Interlock สำเร็จ (+15 pts): ตั้งจุดตัดที่ I LCL 24.19 Nm'));
  };

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-extrabold text-sky-800">
          {uiT('Case 2: Assembly I-MR Torque + PLC Interlock (สเปก 25.0 ± 3.0 Nm)')}
        </span>
        <span className="rounded bg-sky-100 px-2 py-0.5 font-semibold text-sky-800">
          {uiT('ลิมิตจาก PT-01…PT-20 (Phase I) · แสดงผลทศนิยม 2 ตำแหน่ง')}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
        <MiniSpcChart
          title={uiT('I Chart (คลิกจุด OOC)')}
          points={stats.iPoints}
          cl={stats.iBar}
          ucl={stats.iUcl}
          lcl={stats.iLcl}
          selectedIds={selI}
          onToggle={toggleI}
          decimals={2}
        />
        <MiniSpcChart
          title={uiT('MR Chart (คลิกจุด MR Spike)')}
          points={stats.mrPoints}
          cl={stats.mrBar}
          ucl={stats.mrUcl}
          selectedIds={selMr}
          onToggle={toggleMr}
          decimals={2}
        />
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs">
        <div className="mb-1.5 font-bold">{uiT('3. เลือกค่าตั้ง PLC Interlock Trip Point:')}</div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'LSL', label: '22.00 (LSL)' },
            { id: 'LCL', label: `${stats.iLcl.toFixed(2)} (I LCL)` },
            { id: 'MEAN', label: `${stats.iBar.toFixed(2)} (Ī)` },
            { id: 'UCL', label: `${stats.iUcl.toFixed(2)} (I UCL)` },
          ].map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setInterlock(o.id)}
              className={`rounded-lg border px-3 py-1 font-mono font-semibold transition ${
                interlock === o.id ? 'border-sky-600 bg-sky-50 text-sky-900' : 'border-slate-300 hover:bg-slate-50'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleConfirm}
          className="rounded-lg bg-sky-600 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-sky-500 transition"
        >
          {uiT('ยืนยัน Interlock')}
        </button>
        {feedback && (
          <span className={`text-xs font-semibold ${passed ? 'text-emerald-700' : 'text-amber-700'}`}>
            {feedback}
          </span>
        )}
      </div>
    </div>
  );
};

/* ─── Case 3: M10L3-S04 (p & u Chart, L3) ─── */
export const Case3DefectDashboard: React.FC<WorkshopProps> = ({ rows }) => {
  const stats = useMemo(() => {
    const sumN = rows.reduce((a, r) => a + num(r.Inspected_n), 0) || 1;
    const sumDefective = rows.reduce((a, r) => a + num(r.Defective_Units), 0);
    const sumDefects = rows.reduce((a, r) => a + num(r.Total_Defects), 0);
    const pBar = sumDefective / sumN;
    const uBar = sumDefects / sumN;

    const pPoints: MiniChartPoint[] = rows.map((r) => ({
      id: r.Lot_ID,
      value: num(r.p_Rate),
      ucl: num(r.UCL_p),
    }));
    const uPoints: MiniChartPoint[] = rows.map((r) => ({
      id: r.Lot_ID,
      value: num(r.u_Per_Unit),
      ucl: num(r.UCL_u),
    }));
    const pOoc = pPoints.filter((p) => p.ucl !== undefined && p.value > p.ucl).map((p) => p.id);
    const uOoc = uPoints.filter((p) => p.ucl !== undefined && p.value > p.ucl).map((p) => p.id);

    return { pBar, uBar, pPoints, uPoints, pOoc, uOoc };
  }, [rows]);

  const [tab, setTab] = useState<'p' | 'u'>('p');
  const [visitedU, setVisitedU] = useState(false);
  const [selP, setSelP] = useState<string[]>([]);
  const [selU, setSelU] = useState<string[]>([]);
  const [interp, setInterp] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [passed, setPassed] = useState(false);

  const switchTab = (next: 'p' | 'u') => {
    setTab(next);
    if (next === 'u') setVisitedU(true);
  };

  const handleCheck = () => {
    if (!visitedU) {
      setFeedback(uiT('กรุณาสลับไปดู u Chart ด้วย เพื่อเปรียบเทียบทั้งสองกราฟ'));
      return;
    }
    const pOk = selP.length === stats.pOoc.length && stats.pOoc.every((id) => selP.includes(id));
    if (!pOk) {
      setFeedback(uiT('ยังคลิกจุด OOC บน p Chart ไม่ถูกต้อง (ต้องคลิก LOT-13)'));
      return;
    }
    const uOk = selU.length === stats.uOoc.length && stats.uOoc.every((id) => selU.includes(id));
    if (!uOk) {
      setFeedback(uiT('ยังคลิกจุด OOC บน u Chart ไม่ถูกต้อง (ต้องคลิก LOT-17)'));
      return;
    }
    if (interp !== 0) {
      setFeedback(uiT('คำอธิบายยังไม่ถูก: LOT-13 เสียทั้งชิ้นสูง (p) ส่วน LOT-17 มีจำนวนตำหนิต่อชิ้นสูง (u) ทั้งที่ชิ้นเสียปกติ'));
      return;
    }
    awardM10Score('L3');
    setPassed(true);
    setFeedback(uiT('ถูกต้องครบถ้วน! พบ LOT-13 (p) และ LOT-17 (u) · +15 pts'));
  };

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-extrabold text-sky-800">
          {uiT('Case 3: p & u Chart (Pooled p̄ = {0}, ū = {1})', stats.pBar.toFixed(4), stats.uBar.toFixed(4))}
        </span>
        <div className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5">
          <button
            type="button"
            onClick={() => switchTab('p')}
            className={`rounded-md px-3 py-1 text-xs font-bold ${tab === 'p' ? 'bg-sky-600 text-white' : 'text-slate-700'}`}
          >
            p Chart
          </button>
          <button
            type="button"
            onClick={() => switchTab('u')}
            className={`rounded-md px-3 py-1 text-xs font-bold ${tab === 'u' ? 'bg-sky-600 text-white' : 'text-slate-700'}`}
          >
            u Chart
          </button>
        </div>
      </div>

      {tab === 'p' ? (
        <MiniSpcChart
          title={uiT('p Chart — สัดส่วนชิ้นงานเสีย (คลิก LOT ที่เกิน UCL_p)')}
          points={stats.pPoints}
          cl={stats.pBar}
          selectedIds={selP}
          onToggle={(id) => setSelP((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))}
          decimals={4}
        />
      ) : (
        <MiniSpcChart
          title={uiT('u Chart — ตำหนิต่อหน่วย (คลิก LOT ที่เกิน UCL_u)')}
          points={stats.uPoints}
          cl={stats.uBar}
          selectedIds={selU}
          onToggle={(id) => setSelU((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))}
          decimals={4}
        />
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-1.5 text-xs">
        <div className="font-bold">{uiT('การตีความความแตกต่างระหว่าง LOT-13 และ LOT-17:')}</div>
        {[
          uiT('LOT-13 คือสัดส่วนชิ้นงานเสียสูง (defective units) ส่วน LOT-17 คือจำนวนตำหนิต่อชิ้นสูง (defects) ทั้งที่จำนวนชิ้นเสียปกติ → สาเหตุและมาตรการคนละแบบ'),
          uiT('ทั้งสองล็อตคือปัญหาเดียวกัน'),
          uiT('LOT-17 ไม่เป็นไรเพราะจำนวนชิ้นเสียปกติ'),
          uiT('ต้องเปลี่ยนไปใช้ X̄-R chart'),
        ].map((opt, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setInterp(idx)}
            className={`block w-full rounded border px-2 py-1 text-left transition ${
              interp === idx ? 'border-sky-600 bg-sky-50 font-semibold' : 'border-slate-200 hover:bg-slate-50'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheck}
          className="rounded-lg bg-sky-600 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-sky-500 transition"
        >
          {uiT('ตรวจคำตอบ Case 3')}
        </button>
        {feedback && (
          <span className={`text-xs font-semibold ${passed ? 'text-emerald-700' : 'text-amber-700'}`}>
            {feedback}
          </span>
        )}
      </div>
    </div>
  );
};

/* ─── Case 4: M10L4-S04 (Capstone PPAP Release, L4) ─── */
export const Case4PpapDashboard: React.FC<WorkshopProps> = ({ rows }) => {
  const stats = useMemo(() => {
    const xbars = rows.map((r) => num(r.Xbar_mm));
    const ranges = rows.map((r) => num(r.Range_mm));
    const xDoubleBar = xbars.reduce((a, b) => a + b, 0) / (xbars.length || 1);
    const rBar = ranges.reduce((a, b) => a + b, 0) / (ranges.length || 1);
    const xUcl = xDoubleBar + 0.577 * rBar;
    const xLcl = xDoubleBar - 0.577 * rBar;
    const rUcl = 2.114 * rBar;
    const sigmaWithin = rBar / 2.326;
    const cpu = (50.1 - xDoubleBar) / (3 * (sigmaWithin || 1));
    const cpl = (xDoubleBar - 49.9) / (3 * (sigmaWithin || 1));
    const cpk = Math.min(cpu, cpl);

    const xPoints: MiniChartPoint[] = rows.map((r) => ({ id: r.Subgroup_ID, value: num(r.Xbar_mm) }));
    const oocCount = xPoints.filter((p) => p.value > xUcl || p.value < xLcl).length;

    return { xDoubleBar, rBar, xUcl, xLcl, rUcl, sigmaWithin, cpu, cpl, cpk, xPoints, oocCount };
  }, [rows]);

  const [cpkInput, setCpkInput] = useState('');
  const [g1, setG1] = useState(false);
  const [g2, setG2] = useState(false);
  const [g3, setG3] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const parsedCpk = Number(cpkInput);
  const is247Trap = cpkInput.trim() !== '' && Math.abs(parsedCpk - 2.47) <= 0.015;
  const cpkValid = cpkInput.trim() !== '' && Number.isFinite(parsedCpk) && Math.abs(parsedCpk - stats.cpk) <= 0.02;
  const canSubmit = cpkValid && g1 && g2 && g3;

  const handleSubmit = () => {
    if (!canSubmit) return;
    awardM10Score('L4');
    setSubmitted(true);
  };

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-extrabold text-sky-800">
          {uiT('Case 4: Capstone PPAP Release (สเปก 50.000 ± 0.100 mm)')}
        </span>
        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
          {uiT('{0} OOC (X̄ UCL {1} · LCL {2} · R UCL {3})', String(stats.oocCount), stats.xUcl.toFixed(4), stats.xLcl.toFixed(4), stats.rUcl.toFixed(4))}
        </span>
      </div>

      <MiniSpcChart
        title={uiT('X̄ Mini Chart — PPAP Stability Check')}
        points={stats.xPoints}
        cl={stats.xDoubleBar}
        ucl={stats.xUcl}
        lcl={stats.xLcl}
        selectedIds={[]}
        onToggle={() => {}}
        decimals={4}
      />

      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 text-xs">
        <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-1.5">
          <label className="block font-bold" htmlFor="ppap-cpk-input">
            {uiT('1. ยืนยันค่า Cpk(AIAG) (within-subgroup, σ̂w = {0}):', stats.sigmaWithin.toFixed(5))}
          </label>
          <input
            id="ppap-cpk-input"
            type="number"
            step="0.01"
            value={cpkInput}
            onChange={(e) => setCpkInput(e.target.value)}
            placeholder="2.44"
            className="w-full rounded border border-slate-300 px-2.5 py-1 font-mono text-xs"
          />
          {is247Trap && (
            <p className="text-amber-700 font-semibold">
              {uiT('2.47 ใช้ overall SD (Cpk(JEDEC)) สำหรับอ้างอิงเท่านั้น เกณฑ์ PPAP ต้องใช้ Cpk(AIAG) (within-subgroup) = 2.44')}
            </p>
          )}
          {cpkInput.trim() !== '' && !cpkValid && !is247Trap && (
            <p className="text-amber-700 font-semibold">
              {uiT('ค่า Cpk(AIAG) ยังไม่ตรง (คำนวณ min(Cpu, Cpl) จาก σ̂w = R̄/2.326)')}
            </p>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-1.5">
          <div className="font-bold">{uiT('2. ตรวจครบ 3 Gates:')}</div>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={g1} onChange={(e) => setG1(e.target.checked)} />
            <span>{uiT('MSA %GRR < 10% (ผ่านจากข้อมูลเคส)')}</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={g2} onChange={(e) => setG2(e.target.checked)} />
            <span>{uiT('Stability 0 OOC (คำนวณจริง)')}</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={g3} onChange={(e) => setG3(e.target.checked)} />
            <span>{uiT('Cpk(AIAG) ≥ 1.67 (เกณฑ์โรงงาน AIAG)')}</span>
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!canSubmit}
          onClick={handleSubmit}
          className="rounded-lg bg-sky-600 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-sky-500 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          {uiT('ส่งขออนุมัติ PPAP Release')}
        </button>
      </div>

      {submitted && (
        <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5 text-xs text-emerald-900 space-y-0.5">
          <div className="font-bold">{uiT('ส่งขออนุมัติแล้ว · ผ่านเงื่อนไข · +15 pts')}</div>
          <div>
            {uiT('Case 4 · สเปก 50.000 ± 0.100 mm · Cpk(AIAG) = {0} · 3/3 Gates ผ่านเงื่อนไข', stats.cpk.toFixed(2))}
          </div>
        </div>
      )}
    </div>
  );
};
