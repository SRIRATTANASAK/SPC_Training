import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { QuestionItem } from '../../lib/types';
import { getProgressStore } from '../../lib/storage';
import { InlineMarkdown } from '../MarkdownContent';
import { withBase } from '../../lib/base';
import { useLang } from '../../lib/langContext';
import { uiT } from '../../lib/uiI18n';

interface Props {
  questions: QuestionItem[];
  examId?: string;
  moduleId?: string;
  showQuestionId?: boolean;
}

function sampleN<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

export interface ExamQuestionItem extends QuestionItem {
  shuffledChoices: Array<{ key: 'A' | 'B' | 'C' | 'D'; label: string }>;
}

// สัดส่วนสอบ 20 ข้อ: [ข้อแรก, ข้อสุดท้าย, จำนวนข้อ] ต่อบท
// M3–M10 จาก 04_interactive_logic.md (Stratified Random Draw) และช่วงข้อจาก 06_assessment_bank.md
const EXAM_PLANS: Record<string, Array<[number, number, number]>> = {
  'EXAM-M1': [[1, 10, 3], [11, 30, 6], [31, 50, 6], [51, 60, 5]],
  'EXAM-M2': [[1, 10, 3], [11, 25, 5], [26, 45, 7], [46, 60, 5]],
  'EXAM-M3': [[1, 12, 4], [13, 24, 4], [25, 42, 6], [43, 60, 6]],
  'EXAM-M5': [[1, 12, 4], [13, 24, 5], [25, 40, 5], [41, 60, 6]],
  'EXAM-M6': [[1, 15, 5], [16, 30, 5], [31, 45, 5], [46, 60, 5]],
  'EXAM-M9': [[1, 15, 5], [16, 30, 5], [31, 45, 5], [46, 60, 5]],
  'EXAM-M4': [[1, 12, 4], [13, 24, 4], [25, 42, 6], [43, 60, 6]],
  'EXAM-M7': [[1, 15, 5], [16, 30, 5], [31, 45, 5], [46, 60, 5]],
  'EXAM-M8': [[1, 15, 5], [16, 30, 5], [31, 45, 5], [46, 60, 5]],
  'EXAM-M10': [[1, 15, 5], [16, 30, 5], [31, 45, 5], [46, 60, 5]],
};

function drawStratified(pool: QuestionItem[], examId: string, randomize = true): ExamQuestionItem[] {
  const byRange = (lo: number, hi: number) =>
    pool.filter((q) => {
      const n = Number(q.id.split('-Q')[1]);
      return n >= lo && n <= hi;
    });

  // โมดูลที่ไม่มีในตารางใช้สัดส่วนของ M1 เหมือนเดิม
  const plan = EXAM_PLANS[examId] ?? EXAM_PLANS['EXAM-M1'];
  const selected = plan.flatMap(([lo, hi, n]) =>
    randomize ? sampleN(byRange(lo, hi), n) : byRange(lo, hi).slice(0, n)
  );

  return selected.map((q) => {
    const keys: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
    const valid = keys
      .filter((k) => q.choices[k] && q.choices[k] !== '-')
      .map((k) => ({ key: k, label: q.choices[k] }));
    return {
      ...q,
      shuffledChoices: randomize ? sampleN(valid, valid.length) : valid,
    };
  });
}

// ลิงก์บทที่ควรทบทวน M3–M10: LO-Mn-0k → หน้าแรกของบท (ชื่อบทตาม spec_m3_10_web §3.4)
const WEAK_LESSON_LINKS: Record<string, Record<string, { href: string; label: string }>> = {
  M3: {
    'LO-M3-01': { href: '/module-03/M3L1-S01', label: "Lesson 1: Sampling Strategy" },
    'LO-M3-02': { href: '/module-03/M3L2-S01', label: "Lesson 2: Confidence Interval" },
    'LO-M3-03': { href: '/module-03/M3L3-S01', label: "Lesson 3: Hypothesis Testing" },
    'LO-M3-04': { href: '/module-03/M3L4-S01', label: "Lesson 4: Practical Tests & Machine A vs B Workshop" },
  },
  M5: {
    'LO-M5-01': { href: '/module-05/M5L1-S01', label: "Lesson 1: Introduction to SPC" },
    'LO-M5-02': { href: '/module-05/M5L2-S01', label: "Lesson 2: Control Chart Principle" },
    'LO-M5-03': { href: '/module-05/M5L3-S01', label: "Lesson 3: Stability Assessment" },
    'LO-M5-04': { href: '/module-05/M5L4-S01', label: "Lesson 4: Western Electric Rules, Nelson Rules & Workshop" },
  },
  M6: {
    'LO-M6-01': { href: '/module-06/M6L1-S01', label: "Lesson 1: Variable Data Control Charts" },
    'LO-M6-02': { href: '/module-06/M6L2-S01', label: "Lesson 2: Attribute Control Charts" },
    'LO-M6-03': { href: '/module-06/M6L3-S01', label: "Lesson 3: Control Chart Selection Matrix" },
    'LO-M6-04': { href: '/module-06/M6L4-S01', label: "Lesson 4: Workshop — 10 Real Factory Scenarios & Calculation" },
  },
  M9: {
    'LO-M9-01': { href: '/module-09/M9L1-S01', label: "Lesson 1: Why MSA Before SPC" },
    'LO-M9-02': { href: '/module-09/M9L2-S01', label: "Lesson 2: Gage R&R (Repeatability, Reproducibility, %GRR, ndc)" },
    'LO-M9-03': { href: '/module-09/M9L3-S01', label: "Lesson 3: Bias, Linearity & Stability" },
    'LO-M9-04': { href: '/module-09/M9L4-S01', label: "Lesson 4: Gage R&R Report Workshop & Bridge to Module 10" },
  },
  M4: {
    'LO-M4-01': { href: '/module-04/M4L1-S01', label: "Lesson 1: Understanding Process Variation — VOP vs VOC" },
    'LO-M4-02': { href: '/module-04/M4L2-S01', label: "Lesson 2: Specification vs Process" },
    'LO-M4-03': { href: '/module-04/M4L3-S01', label: "Lesson 3: Process Capability Indices — Cp, Cpk(AIAG), Pp, Cpk(JEDEC)" },
    'LO-M4-04': { href: '/module-04/M4L4-S01', label: "Lesson 4: AIAG/VDA & JEDEC JESD557C + Capability Workshop" },
  },
  M7: {
    'LO-M7-01': { href: '/module-07/M7L1-S01', label: "Lesson 1: SPC Implementation Roadmap" },
    'LO-M7-02': { href: '/module-07/M7L2-S01', label: "Lesson 2: SPC in 4 Core Manufacturing Processes" },
    'LO-M7-03': { href: '/module-07/M7L3-S01', label: "Lesson 3: Process Monitoring, Reaction Plan & Escalation" },
    'LO-M7-04': { href: '/module-07/M7L4-S01', label: "Lesson 4: Layered Process Audit (LPA) & Control Plan Workshop" },
  },
  M8: {
    'LO-M8-01': { href: '/module-08/M8L1-S01', label: "Lesson 1: Out of Control Action Plan (OCAP)" },
    'LO-M8-02': { href: '/module-08/M8L2-S01', label: "Lesson 2: SPC + 7 QC Tools" },
    'LO-M8-03': { href: '/module-08/M8L3-S01', label: "Lesson 3: Deep Root Cause Analysis (5 Why, Is/Is-Not, FTA & Poka-Yoke)" },
    'LO-M8-04': { href: '/module-08/M8L4-S01', label: "Lesson 4: PDCA / Kaizen / DMAIC / 8D & Production OOC Workshop" },
  },
  M10: {
    'LO-M10-01': { href: '/module-10/M10L1-S01', label: "Lesson 1: Case 1 — Machining Process (X̄-R Chart + Cp / Cpk(AIAG))" },
    'LO-M10-02': { href: '/module-10/M10L2-S01', label: "Lesson 2: Case 2 — Assembly Process (I-MR Torque Monitoring)" },
    'LO-M10-03': { href: '/module-10/M10L3-S01', label: "Lesson 3: Case 3 — Defect Monitoring (p Chart & u Chart)" },
    'LO-M10-04': { href: '/module-10/M10L4-S01', label: "Lesson 4: Case 4 — PPAP Process Release Study & Graduation" },
  },
};

const PAGE_SIZE = 2;

export const FinalExam: React.FC<Props> = ({ questions, examId, moduleId, showQuestionId = false }) => {
  const lang = useLang();
  const resolvedModuleId = useMemo(() => {
    if (moduleId) return moduleId.toUpperCase();
    if (examId && examId.startsWith('EXAM-M')) return examId.replace('EXAM-', '').toUpperCase();
    const firstQ = questions[0]?.id ?? 'M1-Q001';
    return firstQ.split('-')[0] || 'M1';
  }, [moduleId, examId, questions]);

  const resolvedExamId = examId ?? `EXAM-${resolvedModuleId}`;
  const modNum = resolvedModuleId.replace(/^M/i, '') || '1';

  // เรนเดอร์ลำดับคงที่ตอน SSR/Hydration เพื่อไม่ให้เกิด React #418 แล้วสุ่มชุดข้อสอบจริงทันทีหลัง mount บนเบราว์เซอร์
  const [examSet, setExamSet] = useState<ExamQuestionItem[]>(() => drawStratified(questions, resolvedExamId, false));
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [page, setPage] = useState(0);

  useEffect(() => {
    setExamSet(drawStratified(questions, resolvedExamId, true));
    setAnswers({});
    setSubmitted(false);
    setPage(0);
  }, [questions, resolvedExamId]);

  const totalPages = Math.ceil(examSet.length / PAGE_SIZE);
  const visibleQuestions = examSet.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const score = useMemo(() => examSet.filter((q) => answers[q.id] === q.correct).length, [examSet, answers]);
  const pct = examSet.length > 0 ? Math.round((score / examSet.length) * 100) : 0;
  const passed = pct >= 80;

  const weakLessons = useMemo(() => {
    const extra = WEAK_LESSON_LINKS[resolvedModuleId];
    const map: Record<string, { ok: number; total: number; href: string; label: string }> = extra
      ? Object.fromEntries(
          Object.entries(extra).map(([lo, v]) => [lo, { ok: 0, total: 0, href: withBase(v.href), label: v.label }])
        )
      : resolvedModuleId === 'M2'
        ? {
            'LO-M2-01': { ok: 0, total: 0, href: withBase('/module-02/M2L1-S01'), label: 'Lesson 1: Concept of Variation' },
            'LO-M2-02': { ok: 0, total: 0, href: withBase('/module-02/M2L2-S01'), label: 'Lesson 2: Probability Basics & Sampling' },
            'LO-M2-03': { ok: 0, total: 0, href: withBase('/module-02/M2L3-S01'), label: 'Lesson 3: Probability Distributions' },
            'LO-M2-04': { ok: 0, total: 0, href: withBase('/module-02/M2L4-S01'), label: 'Lesson 4: Central Limit Theorem & CTQ' },
          }
        : {
            'LO-M1-01': { ok: 0, total: 0, href: withBase('/module-01/M1L1-S01'), label: 'Lesson 1: Why Statistics & COPQ' },
            'LO-M1-02': { ok: 0, total: 0, href: withBase('/module-01/M1L2-S01'), label: 'Lesson 2: Data Types & NOIR Scales' },
            'LO-M1-03': { ok: 0, total: 0, href: withBase('/module-01/M1L3-S01'), label: 'Lesson 3: Descriptive Statistics' },
            'LO-M1-04': { ok: 0, total: 0, href: withBase('/module-01/M1L4-S01'), label: 'Lesson 4: Data Visualization' },
          };
    for (const q of examSet) {
      if (map[q.lo]) {
        map[q.lo].total++;
        if (answers[q.id] === q.correct) map[q.lo].ok++;
      }
    }
    return Object.values(map).filter((m) => m.total > 0 && m.ok / m.total < 0.8);
  }, [examSet, answers, resolvedModuleId]);

  const handleSubmit = () => {
    setSubmitted(true);
    const store = getProgressStore(resolvedModuleId);
    store.save({
      var_exam_score: pct,
      var_exam_passed: passed,
    });
  };

  const handleRetry = useCallback(() => {
    setExamSet(drawStratified(questions, resolvedExamId));
    setAnswers({});
    setSubmitted(false);
    setPage(0);
  }, [questions, resolvedExamId]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            {uiT('แบบทดสอบปลายโมดูลที่ {0} (20 ข้อจากคลัง 60 ข้อ)', modNum)}
          </h3>
          <p className="text-xs text-slate-600">
            {uiT('เกณฑ์ผ่าน: ≥ 80% (16 / 20 ข้อ) — หน้า {0} / {1}', page + 1, totalPages)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
            {uiT('ตอบแล้ว {0} / {1} ข้อ', Object.keys(answers).length, examSet.length)}
          </span>
        </div>
      </div>

      {submitted && (
        <div
          className={`rounded-xl border-2 p-3 ${
            passed ? 'border-emerald-400 bg-emerald-50 text-emerald-950' : 'border-amber-400 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm sm:text-base font-extrabold">
              {uiT('ผลคะแนน: {0} / {1} ({2}%) —', score, examSet.length, pct)}{' '}
              {passed
                ? uiT('✓ ผ่านเกณฑ์ Module {0}!', modNum)
                : uiT('✕ ยังไม่ถึง 80% ลองทบทวนบทที่พลาดนะคะ')}
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="rounded-lg bg-white px-3 py-1 text-xs font-bold text-slate-800 shadow-sm border border-slate-300 hover:bg-slate-50 transition cursor-pointer"
            >
              {uiT('ทำแบบทดสอบอีกครั้ง (สุ่มชุดใหม่)')}
            </button>
          </div>
          {!passed && weakLessons.length > 0 && (
            <div className="mt-1.5 text-xs flex flex-wrap items-center gap-2">
              <span className="font-bold">{uiT('บทเรียนแนะนำให้ทบทวน:')}</span>
              {weakLessons.map((w) => (
                <a
                  key={w.href}
                  href={w.href}
                  className="rounded-md bg-white px-2 py-0.5 font-semibold text-sky-800 underline shadow-sm"
                >
                  {w.label} ({w.ok}/{w.total})
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="space-y-3 transition-opacity duration-300">
        {visibleQuestions.map((q, idx) => {
          const qNum = page * PAGE_SIZE + idx + 1;
          return (
            <div key={q.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                <span>{uiT('ข้อที่ {0} จาก {1} ข้อ', qNum, examSet.length)}</span>
                {showQuestionId && <span className="font-mono text-[11px] text-slate-500">{q.id}</span>}
              </div>
              <div className="text-sm font-bold text-slate-900">
                {qNum}. <InlineMarkdown text={lang === 'en' ? (q.questionEn || q.question) : q.question} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.shuffledChoices.map(({ key: k, label }, choiceIdx) => {
                  const displayLetter = String.fromCharCode(65 + choiceIdx);
                  const picked = answers[q.id] === k;
                  const isRight = q.correct === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => !submitted && setAnswers((prev) => ({ ...prev, [q.id]: k }))}
                      className={`rounded-lg border px-3 py-1.5 text-left text-xs transition ${
                        submitted
                          ? isRight
                            ? 'border-emerald-500 bg-emerald-50 font-bold text-emerald-900'
                            : picked
                              ? 'border-rose-500 bg-rose-50 text-rose-900'
                              : 'border-slate-200 bg-white text-slate-600'
                          : picked
                            ? 'border-sky-600 bg-sky-50 font-bold text-sky-900'
                            : 'border-slate-200 bg-white hover:bg-slate-100'
                      }`}
                    >
                      <strong>{displayLetter})</strong>{' '}
                      <InlineMarkdown text={lang === 'en' ? (q.choicesEn?.[k] || label) : label} />
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <div className="rounded bg-white p-2 text-xs text-slate-700 border border-slate-200">
                  <strong>{uiT('เฉลย ({0}):', q.correct)}</strong>{' '}
                  <InlineMarkdown text={lang === 'en' ? (q.explanationEn || q.explanation) : q.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
          >
            {uiT('← ข้อก่อนหน้า')}
          </button>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                className={`h-6 w-6 rounded text-[11px] font-bold ${
                  page === i ? 'bg-sky-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
          >
            {uiT('ข้อถัดไป →')}
          </button>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="rounded-lg bg-sky-700 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-sky-700 shadow"
        >
          {uiT('ส่งข้อสอบ {0} ทั้ง 20 ข้อ', resolvedExamId)}
        </button>
      </div>
    </div>
  );
};