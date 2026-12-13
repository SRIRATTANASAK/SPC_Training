import React from 'react';
import { FONT, SvgShell } from './ResponsiveSvg';
import { uiT } from '../../../lib/uiI18n';

// M8-VISUALS-2026-12-05 (V18): conceptual split of observed variance into part + gage.
// Deliberately carries NO proportion: the boundary is drawn as an unknown band ("?"), not at a value.

export const VarianceSplit: React.FC<{ w: number; title: string; step?: number }> = ({ w, title, step }) => {
  const show = (k: number) => step === undefined || step >= k;
  const PAD = 8;
  const bw = w - 2 * PAD;
  const unk0 = PAD + bw * 0.35;
  const unk1 = PAD + bw * 0.65;
  return (
    <SvgShell w={w} h={150} title={title} data={{ proportion: 'none' }}>
      <defs>
        <linearGradient id={`vs-unknown-${w}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <text x={w / 2} y={16} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#0f172a">
        σ²(obs) = σ²(part) + σ²(gage)
      </text>
      <text x={PAD} y={38} fontSize={FONT} fill="#334155">
        {uiT('ความแปรปรวนที่เห็นบน Control Chart')}
      </text>
      <rect x={PAD} y={44} width={bw} height={22} rx={4} fill="#64748b" />
      <text x={w / 2} y={60} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#fff">
        σ²(obs)
      </text>
      {show(1) && (
        <g data-split="">
          <rect x={PAD} y={84} width={unk0 - PAD} height={22} fill="#38bdf8" />
          <rect x={unk0} y={84} width={unk1 - unk0} height={22} fill={`url(#vs-unknown-${w})`} />
          <rect x={unk1} y={84} width={PAD + bw - unk1} height={22} fill="#f59e0b" />
          <rect x={PAD} y={84} width={bw} height={22} rx={4} fill="none" stroke="#334155" />
          <text x={PAD + 6} y={100} fontSize={FONT} fontWeight={700} fill="#0c4a6e">
            σ²(part)
          </text>
          <text x={PAD + bw - 6} y={100} textAnchor="end" fontSize={FONT} fontWeight={700} fill="#78350f">
            σ²(gage)
          </text>
          <text x={(unk0 + unk1) / 2} y={100} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#0f172a">
            ?
          </text>
          <text x={w / 2} y={126} textAnchor="middle" fontSize={FONT} fill="#334155">
            {uiT('เส้นแบ่งยังไม่รู้ — ภาพเชิงแนวคิด ไม่มีสัดส่วน')}
          </text>
          <text x={w / 2} y={143} textAnchor="middle" fontSize={FONT} fontWeight={700} fill="#b45309">
            {uiT('สัดส่วนจริงต้องวัดด้วย Gage R&R (Module 9)')}
          </text>
        </g>
      )}
    </SvgShell>
  );
};
