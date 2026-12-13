import React from 'react';
import { uiT } from '../../lib/uiI18n';
import { withBase } from '../../lib/base';
import { SamplingDiagram } from '../visuals/kit/SamplingDiagram';

export interface SceneVisualProps {
  playing: boolean;
  params?: Record<string, unknown>;
}

export const ConveyorMagnifier: React.FC<SceneVisualProps> = ({ playing }) => (
  <div className="w-[90%] h-[90%] flex flex-col items-center justify-between py-1" data-testid="scene-graphic">
    <svg viewBox="0 0 820 260" className="w-full h-[80%]" style={{ fontFamily: 'inherit' }}>
      <rect x="20" y="165" width="780" height="32" rx="16" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.5" />
      <g className={playing ? 'anim-conveyor' : ''}>
        {[80, 185, 290, 395, 500, 605, 710].map((cx, i) => {
          const isPicked = i === 2 || i === 4;
          return (
            <g key={cx}>
              <circle
                cx={cx}
                cy="128"
                r="28"
                fill={isPicked ? '#fef3c7' : '#ffffff'}
                stroke={isPicked ? '#d97706' : '#64748b'}
                strokeWidth={isPicked ? 3.5 : 2}
              />
              <text x={cx} y="134" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1e293b">
                #{i + 1}
              </text>
            </g>
          );
        })}
      </g>
      <g className={playing ? 'anim-sweep' : ''}>
        <circle cx="290" cy="128" r="46" fill="rgba(2,132,199,0.08)" stroke="#0284c7" strokeWidth="5" />
        <line x1="323" y1="161" x2="365" y2="203" stroke="#0284c7" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
    <div className="flex items-center justify-center gap-6 text-sm">
      <span className="px-4 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 font-semibold">
        {uiT('สุ่มถูกวิธี = ประหยัดเวลา & ข้อมูลแม่นยำ')}
      </span>
      <span className="px-4 py-1.5 rounded-full bg-rose-50 border border-rose-300 text-rose-800 font-semibold">
        {uiT('สุ่มผิดวิธี = ข้อมูลหลอกทั้งไลน์')}
      </span>
    </div>
  </div>
);

export const ThreeIcons: React.FC<SceneVisualProps> = ({ playing }) => (
  <div className="w-[92%] h-[88%] flex items-center justify-center">
    <div className="grid grid-cols-4 gap-4 w-full h-full items-stretch">
      {[
        { num: '1', title: uiT('ออกแบบการเก็บข้อมูล'), sub: 'Sampling Strategy', color: 'border-sky-400 bg-sky-50 text-sky-900' },
        { num: '2', title: uiT('ช่วงความเชื่อมั่น'), sub: 'Confidence Interval', color: 'border-indigo-400 bg-indigo-50 text-indigo-900' },
        { num: '3', title: uiT('ทดสอบสมมติฐาน'), sub: 'Hypothesis Testing', color: 'border-emerald-400 bg-emerald-50 text-emerald-900' },
        { num: '4', title: uiT('ลงมือทดสอบจริง'), sub: 'Applied Testing', color: 'border-amber-400 bg-amber-50 text-amber-900' },
      ].map((item, idx) => (
        <div
          key={item.num}
          className={`rounded-2xl border-2 p-4 flex flex-col items-center justify-center text-center gap-3 shadow-sm ${item.color} ${
            playing ? 'anim-float' : ''
          }`}
          style={playing ? { animationDelay: `${idx * 180}ms` } : undefined}
        >
          <div className="w-12 h-12 rounded-full bg-white border-2 border-current flex items-center justify-center text-xl font-bold">
            {item.num}
          </div>
          <div className="text-lg font-bold leading-snug">{item.title}</div>
          <div className="text-xs opacity-80 font-semibold">{item.sub}</div>
        </div>
      ))}
    </div>
  </div>
);

export const PipelineScene: React.FC<SceneVisualProps & { step: 1 | 2 | 3 }> = ({ step, playing }) => {
  const steps = [
    { id: 1, title: uiT('ขั้น 1: Rational Subgroup'), desc: uiT('กำหนดว่าเอาหน่วยไหนไว้ในกลุ่มเดียวกัน') },
    { id: 2, title: uiT('ขั้น 2: เทคนิคการสุ่ม'), desc: 'Simple Random / Systematic / Stratified' },
    { id: 3, title: uiT('ขั้น 3: ขนาดกลุ่มและความถี่'), desc: uiT('เช่น กลุ่มละ 5 ชิ้น ทุก 1 ชั่วโมง') },
  ];
  return (
    <div className="w-[90%] h-[88%] flex flex-col items-center justify-center gap-6">
      <div className="flex items-stretch justify-center gap-4 w-full h-[68%]">
        {steps.map((s, idx) => {
          const active = s.id === step;
          const done = s.id < step;
          return (
            <React.Fragment key={s.id}>
              <div
                className={`flex-1 rounded-2xl border-2 p-6 flex flex-col justify-center gap-2 transition-all duration-300 ${
                  active
                    ? `border-sky-600 bg-sky-50 shadow-md scale-[1.03] ${playing ? 'anim-float' : ''}`
                    : done
                    ? 'border-emerald-400 bg-emerald-50/80 opacity-90'
                    : 'border-slate-200 bg-slate-50 opacity-60'
                }`}
              >
                <div className="text-lg font-bold text-slate-900">{s.title}</div>
                <div className="text-sm text-slate-700 leading-relaxed">{s.desc}</div>
              </div>
              {idx < 2 && (
                <div className={`flex items-center text-3xl font-bold text-sky-500 ${playing ? 'animate-pulse' : ''}`}>→</div>
              )}
            </React.Fragment>
          );
        })}
      </div>
      <div className="text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-300 px-5 py-2 rounded-full">
        {uiT('ลำดับนี้สำคัญ: ถ้ากลุ่มผิด เทคนิคดีแค่ไหนก็ไม่ช่วย')}
      </div>
    </div>
  );
};

export const ConveyorWindowN5: React.FC<SceneVisualProps> = ({ playing }) => (
  <div className="w-[90%] h-[90%] flex flex-col items-center justify-between py-1" data-testid="scene-graphic">
    <svg viewBox="0 0 820 250" className="w-full h-[84%]" style={{ fontFamily: 'inherit' }}>
      <rect x="20" y="175" width="780" height="26" rx="13" fill="#e2e8f0" />
      <rect x="180" y="55" width="380" height="108" rx="18" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3.5" strokeDasharray="8 5" />
      <text x="370" y="38" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0369a1">
        {uiT('Subgroup Window (n = 5 ชิ้นติดกัน)')}
      </text>
      <g className={playing ? 'anim-conveyor' : ''}>
        {[90, 220, 295, 370, 445, 520, 650, 730].map((cx, i) => {
          const inWindow = i >= 1 && i <= 5;
          return (
            <circle
              key={cx}
              cx={cx}
              cy="112"
              r="24"
              fill={inWindow ? '#0284c7' : '#cbd5e1'}
              stroke={inWindow ? '#075985' : '#94a3b8'}
              strokeWidth="2.5"
            />
          );
        })}
      </g>
    </svg>
    <div className="text-base text-slate-700 font-semibold">
      {uiT('ผลิตต่อเนื่องในเวลาสั้นๆ · n = 4–5 ชิ้นเป็นค่าทั่วไปของ X-bar R')}
    </div>
  </div>
);

export const WithinVsMixed: React.FC<SceneVisualProps> = ({ playing }) => (
  <div className="w-[88%] h-[88%] flex items-center justify-center">
    <div className="grid grid-cols-2 gap-6 w-full h-full items-stretch">
      <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50/70 p-6 flex flex-col justify-between">
        <div className="text-lg font-bold text-emerald-900">{uiT('✓ ภายในกลุ่มนิ่ง (Common Cause เท่านั้น)')}</div>
        <div className={`flex items-center justify-center gap-3 py-6 bg-white rounded-xl border border-emerald-200 ${playing ? 'anim-float' : ''}`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} className="w-11 h-11 rounded-full bg-emerald-500 text-white text-base font-bold flex items-center justify-center shadow-sm">
              A
            </span>
          ))}
        </div>
        <div className="text-sm font-medium text-emerald-900">{uiT('เครื่องเดียวกัน · กะเดียวกัน · เวลาติดกัน')}</div>
      </div>
      <div className="rounded-2xl border-2 border-rose-400 bg-rose-50/70 p-6 flex flex-col justify-between">
        <div className="text-lg font-bold text-rose-900">{uiT('✕ ห้ามผสม (Mixed Sources)')}</div>
        <div className={`flex items-center justify-center gap-3 py-6 bg-white rounded-xl border border-rose-200 ${playing ? 'animate-pulse' : ''}`}>
          <span className="w-11 h-11 rounded-full bg-sky-500 text-white text-base font-bold flex items-center justify-center">A</span>
          <span className="w-11 h-11 rounded-full bg-amber-500 text-white text-base font-bold flex items-center justify-center">B</span>
          <span className="w-11 h-11 rounded-full bg-sky-500 text-white text-base font-bold flex items-center justify-center">A</span>
          <span className="w-11 h-11 rounded-full bg-amber-500 text-white text-base font-bold flex items-center justify-center">B</span>
          <span className="w-11 h-11 rounded-full bg-sky-500 text-white text-base font-bold flex items-center justify-center">A</span>
        </div>
        <div className="text-sm font-medium text-rose-900">{uiT('ห้ามเอา 2 เครื่องหรือคนละกะมารวมใน 1 กลุ่ม')}</div>
      </div>
    </div>
  </div>
);

export const TimelineDrift: React.FC<SceneVisualProps> = ({ playing }) => (
  <div className="w-[88%] h-[88%] flex flex-col items-center justify-between py-2">
    <svg viewBox="0 0 820 260" className="w-full h-[84%]" style={{ fontFamily: 'inherit' }}>
      <line x1="60" y1="55" x2="770" y2="55" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="8 5" />
      <text x="65" y="42" fontSize="16" fill="#dc2626" fontWeight="700">UCL</text>
      <line x1="60" y1="140" x2="770" y2="140" stroke="#64748b" strokeWidth="2" />
      <line x1="60" y1="220" x2="770" y2="220" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="8 5" />
      <polyline
        fill="none"
        stroke="#0284c7"
        strokeWidth="4"
        points="100,144 205,136 310,148 415,130 520,104 625,72 730,38"
      />
      {[
        [100, 144],
        [205, 136],
        [310, 148],
        [415, 130],
        [520, 104],
        [625, 72],
        [730, 38],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i === 6 ? 10 : 7}
          fill={i === 6 ? '#ef4444' : '#0284c7'}
          className={playing && i === 6 ? 'animate-pulse' : ''}
        />
      ))}
      <text x="660" y="24" fontSize="16" fill="#dc2626" fontWeight="700">Special Cause!</text>
    </svg>
    <div className="text-sm text-slate-700 font-semibold">
      {uiT('ดอกกัดเสื่อม / เปลี่ยนล็อต / อุณหภูมิไหล → โผล่ชัดระหว่างกลุ่มทันที')}
    </div>
  </div>
);

export const Cards5: React.FC<SceneVisualProps> = ({ playing }) => (
  <div className="w-[90%] h-[86%] flex items-center justify-center">
    <div className="grid grid-cols-5 gap-4 w-full h-full items-stretch">
      {[
        { name: 'Simple Random', th: uiT('สุ่มอย่างง่าย') },
        { name: 'Systematic', th: uiT('สุ่มเป็นระบบ') },
        { name: 'Stratified', th: uiT('สุ่มแบ่งชั้น') },
        { name: 'Cluster', th: uiT('สุ่มแบบกลุ่ม') },
        { name: 'Multi-stage', th: uiT('สุ่มหลายขั้น') },
      ].map((c, i) => (
        <div
          key={c.name}
          className={`rounded-2xl border-2 border-sky-300 bg-sky-50/80 p-4 text-center flex flex-col items-center justify-center gap-2 shadow-sm ${
            playing ? 'anim-float' : ''
          }`}
          style={playing ? { animationDelay: `${i * 150}ms` } : undefined}
        >
          <div className="w-9 h-9 rounded-full bg-sky-600 text-white text-sm font-bold flex items-center justify-center">
            #{i + 1}
          </div>
          <div className="text-base font-bold text-slate-900">{c.name}</div>
          <div className="text-sm text-slate-600 font-medium">{c.th}</div>
        </div>
      ))}
    </div>
  </div>
);

export const SrsSystematic: React.FC<SceneVisualProps> = ({ playing }) => {
  const randomPicked = new Set([1, 10, 12, 21, 26]);
  return (
    <div className="w-[90%] h-[88%] flex items-stretch justify-center gap-6">
      <div className={`flex-1 rounded-2xl border-2 border-sky-200 bg-white p-5 flex flex-col justify-between ${playing ? 'anim-float' : ''}`}>
        <div className="flex items-center justify-between mb-2">
          <div className="text-base font-bold text-sky-700">{uiT('Simple Random (โอกาสเท่ากันทุกชิ้น)')}</div>
          <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">{uiT('สุ่ม 5 ชิ้น')}</span>
        </div>
        <div className="grid grid-cols-6 gap-2.5 flex-1 items-center py-1">
          {Array.from({ length: 30 }, (_, i) => {
            const picked = randomPicked.has(i);
            return (
              <div key={i} className="flex items-center justify-center">
                <div
                  className={`w-6 h-6 rounded-full border-2 transition-colors ${
                    picked
                      ? 'border-sky-600 bg-sky-500 shadow-sm'
                      : 'border-slate-200 bg-slate-100'
                  }`}
                />
              </div>
            );
          })}
        </div>
        <div className="text-xs text-slate-500 mt-2">{uiT('สุ่มเท่ากันทุกชิ้น (ไม่เว้นช่วง)')}</div>
      </div>
      <div className={`flex-1 rounded-2xl border-2 border-indigo-200 bg-white p-5 flex flex-col justify-between ${playing ? 'anim-float' : ''}`} style={playing ? { animationDelay: '250ms' } : undefined}>
        <div className="flex items-center justify-between mb-2">
          <div className="text-base font-bold text-indigo-700">{uiT('Systematic (ทุกช่วงคงที่)')}</div>
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold">{uiT('ทุกๆ 4 ชิ้น (k = 4)')}</span>
        </div>
        <div className="grid grid-cols-5 gap-2 flex-1 items-center">
          {Array.from({ length: 20 }, (_, i) => {
            const num = i + 1;
            const picked = num % 4 === 0;
            return (
              <div
                key={num}
                className={`rounded-lg border py-2 text-center text-xs font-bold ${
                  picked
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-400'
                }`}
              >
                #{num}
              </div>
            );
          })}
        </div>
        <div className="text-xs text-slate-500 mt-2">{uiT('ระวังรอบเครื่องจักรตรงกับช่วงสุ่ม')}</div>
      </div>
    </div>
  );
};

export const StratifiedCluster: React.FC<SceneVisualProps> = ({ playing }) => {
  const stratUnits = Array.from({ length: 24 }, (_, i) => {
    const group = Math.floor(i / 6);
    const col = i % 6;
    return { group, picked: col === 1 || col === 4 };
  });
  return (
    <div className="w-[90%] h-[88%] flex items-stretch justify-center gap-6">
      <div className={`flex-1 rounded-2xl border-2 border-emerald-200 bg-white p-5 flex flex-col justify-center ${playing ? 'anim-float' : ''}`}>
        <div className="text-base font-bold text-emerald-700 mb-3">{uiT('Stratified (ครบทุก Cavity / กะ)')}</div>
        <SamplingDiagram
          w={380}
          title="Stratified"
          units={stratUnits}
          cols={6}
          groupLabels={['Cav 1', 'Cav 2', 'Cav 3', 'Cav 4']}
        />
      </div>
      <div className="flex-1 rounded-2xl border-2 border-amber-200 bg-white p-5 flex flex-col justify-between">
        <div className="text-base font-bold text-amber-800">{uiT('Cluster / Multi-stage (สุ่มเป็นชุด/พาเลท)')}</div>
        <div className="grid grid-cols-3 gap-3 py-2 flex-1 items-center">
          {[1, 2, 3, 4, 5, 6].map((p) => {
            const picked = p === 2 || p === 5;
            return (
              <div
                key={p}
                className={`rounded-xl border-2 p-4 text-center text-sm font-bold ${
                  picked
                    ? `border-amber-500 bg-amber-100 text-amber-900 ${playing ? 'animate-pulse' : ''}`
                    : 'border-slate-200 bg-slate-50 text-slate-400'
                }`}
              >
                {uiT('พาเลท {0}', p)}
              </div>
            );
          })}
        </div>
        <div className="text-sm text-slate-600 font-medium">{uiT('สุ่ม 2 จาก 6 พาเลท แล้ววัดทุกชิ้นในพาเลท')}</div>
      </div>
    </div>
  );
};

export const NonprobCrossed: React.FC<SceneVisualProps> = ({ playing }) => (
  <div className="w-[86%] h-[86%] flex flex-col items-center justify-between py-2">
    <div className="grid grid-cols-2 gap-4 w-full flex-1 items-stretch">
      {['Convenience (หยิบใกล้มือ)', 'Judgement (เลือกตามใจ)', 'Quota (เก็บตามโควตา)', 'Snowball (บอกต่อ)'].map((m) => (
        <div
          key={m}
          className={`rounded-2xl border-2 border-rose-300 bg-rose-50/80 px-6 py-4 flex items-center gap-4 ${
            playing ? 'animate-pulse' : ''
          }`}
        >
          <span className="text-rose-600 font-bold text-2xl">✕</span>
          <span className="text-lg font-bold text-rose-900 line-through">{uiT(m)}</span>
        </div>
      ))}
    </div>
    <div className="mt-4 text-sm font-bold text-rose-800 bg-rose-50 border border-rose-300 px-5 py-2 rounded-full">
      {uiT('ไม่ควรใช้กับ SPC เพราะผลอาจเอนเอียง (Biased)')}
    </div>
  </div>
);

export const NSliderLimits: React.FC<SceneVisualProps> = ({ playing }) => (
  <div className="w-[88%] h-[86%] flex items-stretch justify-center gap-6">
    <div className="flex-1 rounded-2xl border-2 border-slate-200 bg-white p-6 flex flex-col justify-between text-center">
      <div className="text-base font-bold text-slate-700">{uiT('n = 2 (ขีดจำกัดกว้าง)')}</div>
      <div className="flex-1 my-4 border-y-4 border-dashed border-rose-400 flex items-center justify-center text-base font-semibold text-rose-700 bg-rose-50/50 rounded-lg">
        {uiT('จับความผิดปกติได้ช้ากว่า')}
      </div>
    </div>
    <div className={`flex items-center text-4xl font-bold text-sky-600 ${playing ? 'animate-pulse' : ''}`}>→</div>
    <div className="flex-1 rounded-2xl border-2 border-sky-400 bg-sky-50/50 p-6 flex flex-col justify-between text-center">
      <div className="text-base font-bold text-sky-900">{uiT('n = 5 (ขีดจำกัดแคบลง)')}</div>
      <div className={`h-24 my-auto border-y-4 border-dashed border-emerald-500 flex items-center justify-center text-base font-semibold text-emerald-800 bg-emerald-50/80 rounded-lg ${playing ? 'anim-float' : ''}`}>
        {uiT('จับ Shift เล็กๆ ได้ไวขึ้น')}
      </div>
    </div>
  </div>
);

export const SubgroupGrid25: React.FC<SceneVisualProps> = ({ playing }) => (
  <div className="w-[84%] h-[88%] flex flex-col items-center justify-between py-2">
    <div className="grid grid-cols-5 gap-2.5 w-full flex-1">
      {Array.from({ length: 25 }, (_, i) => (
        <div
          key={i}
          className={`rounded-xl border-2 border-sky-300 bg-sky-50 flex items-center justify-center text-sm font-bold text-sky-900 ${
            playing && i >= 20 ? 'animate-pulse bg-sky-100' : ''
          }`}
        >
          G{i + 1}
        </div>
      ))}
    </div>
    <div className="mt-3 text-base font-semibold text-slate-700">{uiT('โดยทั่วไป 25 กลุ่มขึ้นไป (รวมราว 100 ค่าขึ้นไป)')}</div>
  </div>
);

export const FrequencyClock: React.FC<SceneVisualProps> = ({ playing }) => (
  <div className="w-[88%] h-[88%] flex flex-col items-center justify-between py-2">
    <div className="flex items-stretch justify-center gap-6 w-full flex-1">
      <div className="flex-1 rounded-2xl border-2 border-amber-300 bg-amber-50 p-6 flex flex-col items-center justify-center gap-2 text-center">
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          <circle cx="32" cy="32" r="26" fill="#fff" stroke="#d97706" strokeWidth="3" />
          <line x1="32" y1="32" x2="32" y2="14" stroke="#b45309" strokeWidth="3" strokeLinecap="round" className={playing ? 'anim-spin' : ''} />
        </svg>
        <div className="text-lg font-bold text-amber-900">{uiT('เปลี่ยนเร็ว')}</div>
        <div className="text-sm text-amber-800">{uiT('เก็บถี่ขึ้น (เช่น ทุก 15–30 นาที)')}</div>
      </div>
      <div className="flex-1 rounded-2xl border-2 border-sky-300 bg-sky-50 p-6 flex flex-col items-center justify-center gap-2 text-center">
        <svg viewBox="0 0 64 64" className="w-12 h-12">
          <circle cx="32" cy="32" r="26" fill="#fff" stroke="#0284c7" strokeWidth="3" />
          <line x1="32" y1="32" x2="46" y2="32" stroke="#0369a1" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div className="text-lg font-bold text-sky-900">{uiT('กระบวนการนิ่ง')}</div>
        <div className="text-sm text-sky-800">{uiT('เก็บห่างขึ้น (เช่น ทุก 1–2 ชั่วโมง)')}</div>
      </div>
    </div>
    <a
      href={withBase('/module-03/M3L2-S03')}
      className="mt-3 text-sm font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-4"
    >
      {uiT('ดูสูตรคำนวณขนาดตัวอย่างจากความแม่นยำ → บทช่วงความเชื่อมั่น (M3L2-S03)')}
    </a>
  </div>
);
