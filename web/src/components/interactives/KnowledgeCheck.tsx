import React, { useEffect, useMemo, useState } from 'react';
import type { QuestionItem } from '../../lib/types';
import { getProgressStore } from '../../lib/storage';
import { InlineMarkdown } from '../MarkdownContent';
import { useLang } from '../../lib/langContext';
import { uiT } from '../../lib/uiI18n';

interface Props {
  lessonId: string;
  questions: QuestionItem[];
  fixedQuestionIds?: string[];
  moduleId?: string;
  showQuestionId?: boolean;
}

const LESSON_QUESTION_RANGES: Record<string, [number, number]> = {
  'M1-L1': [1, 10],
  'M1-L2': [11, 30],
  'M1-L3': [31, 50],
  'M2-L1': [1, 10],
  'M2-L2': [11, 25],
  'M2-L3': [26, 45],
  // M3–M10: ช่วงข้อต่อบทจาก 06_assessment_bank.md (spec_m3_10_web §3.5)
  'M3-L1': [1, 12],
  'M3-L2': [13, 24],
  'M3-L3': [25, 42],
  'M5-L1': [1, 12],
  'M5-L2': [13, 24],
  'M5-L3': [25, 40],
  'M6-L1': [1, 15],
  'M6-L2': [16, 30],
  'M6-L3': [31, 45],
  'M9-L1': [1, 15],
  'M9-L2': [16, 30],
  'M9-L3': [31, 45],
  'M9-L4': [46, 60],
  'M4-L1': [1, 12],
  'M4-L2': [13, 24],
  'M4-L3': [25, 42],
  'M7-L1': [1, 15],
  'M7-L2': [16, 30],
  'M7-L3': [31, 45],
  'M8-L1': [1, 15],
  'M8-L2': [16, 30],
  'M8-L3': [31, 45],
  'M10-L1': [1, 15],
  'M10-L2': [16, 30],
  'M10-L3': [31, 45],
  'M10-L4': [46, 60],
};

// ค่าบังคับ Knowledge Check ของ M2 ตาม SPEC_APPROVAL_spc_phaseB1.md ข้อ 3
const FIXED_LESSON_QUESTION_IDS: Record<string, string[]> = {
  'M2-L1': ['M2-Q001', 'M2-Q005'],
  'M2-L2': ['M2-Q012', 'M2-Q018'],
  'M2-L3': ['M2-Q026', 'M2-Q033', 'M2-Q040'],
  // M3–M10: ข้อบังคับจาก 00_lesson_content.md (spec_m3_10_web §3.5)
  'M3-L1': ['M3-Q001', 'M3-Q006', 'M3-Q061', 'M3-Q062'], // REVIEW-2026-12-06: 2 → 4 questions
  'M3-L2': ['M3-Q014', 'M3-Q020'],
  'M3-L3': ['M3-Q027', 'M3-Q034', 'M3-Q039'],
  'M5-L1': ['M5-Q001', 'M5-Q006'],
  'M5-L2': ['M5-Q013', 'M5-Q019'],
  'M5-L3': ['M5-Q025', 'M5-Q033'],
  'M6-L1': ['M6-Q001', 'M6-Q008'],
  'M6-L2': ['M6-Q019', 'M6-Q027'],
  'M6-L3': ['M6-Q037', 'M6-Q042'],
  'M9-L1': ['M9-Q001', 'M9-Q008'],
  'M9-L2': ['M9-Q016', 'M9-Q023'],
  'M9-L3': ['M9-Q031', 'M9-Q038'],
  'M9-L4': ['M9-Q046', 'M9-Q052'],
  'M4-L1': ['M4-Q001', 'M4-Q006'],
  'M4-L2': ['M4-Q013', 'M4-Q018'],
  'M4-L3': ['M4-Q025', 'M4-Q033', 'M4-Q040'],
  'M7-L1': ['M7-Q001', 'M7-Q008'],
  'M7-L2': ['M7-Q016', 'M7-Q023'],
  'M7-L3': ['M7-Q031', 'M7-Q038'],
  'M8-L1': ['M8-Q001', 'M8-Q008'],
  'M8-L2': ['M8-Q016', 'M8-Q023'],
  'M8-L3': ['M8-Q031', 'M8-Q038'],
  'M10-L1': ['M10-Q001', 'M10-Q008'],
  'M10-L2': ['M10-Q016', 'M10-Q023'],
  'M10-L3': ['M10-Q031', 'M10-Q038'],
  'M10-L4': ['M10-Q046', 'M10-Q052'],
};

interface PreparedQuestion {
  question: QuestionItem;
  shuffledChoices: Array<{ key: 'A' | 'B' | 'C' | 'D'; label: string }>;
}

export const KnowledgeCheck: React.FC<Props> = ({
  lessonId,
  questions,
  fixedQuestionIds,
  moduleId,
  showQuestionId = false,
}) => {
  const lang = useLang();
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const resolvedModuleId = useMemo(() => {
    if (moduleId) return moduleId;
    const prefix = lessonId.split('-')[0];
    return prefix || 'M1';
  }, [moduleId, lessonId]);

  const buildPrepared = (randomize: boolean): PreparedQuestion[] => {
    const fixedIds = fixedQuestionIds ?? FIXED_LESSON_QUESTION_IDS[lessonId];
    let picked: QuestionItem[] = [];

    if (fixedIds && fixedIds.length > 0) {
      const qMap = new Map(questions.map((q) => [q.id, q]));
      picked = fixedIds.map((id) => qMap.get(id)).filter((q): q is QuestionItem => Boolean(q));
    } else {
      const [lo, hi] = LESSON_QUESTION_RANGES[lessonId] ?? [1, 10];
      const pool = questions.filter((q) => {
        const num = Number(q.id.split('-Q')[1]);
        return num >= lo && num <= hi;
      });

      const ordered = [...pool];
      if (randomize) {
        for (let i = ordered.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
        }
      }
      const count = lessonId.endsWith('-L3') ? 3 : 2;
      picked = ordered.slice(0, count);
    }

    return picked.map((q) => {
      const keys: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
      const validChoices = keys
        .filter((k) => q.choices[k] && q.choices[k] !== '-')
        .map((k) => ({ key: k, label: q.choices[k] }));

      const orderedChoices = [...validChoices];
      if (randomize) {
        for (let i = orderedChoices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [orderedChoices[i], orderedChoices[j]] = [orderedChoices[j], orderedChoices[i]];
        }
      }
      return { question: q, shuffledChoices: orderedChoices };
    });
  };

  // เรนเดอร์ลำดับคงที่ตอน SSR/Hydration เพื่อไม่ให้เกิด React #418 แล้วสุ่มจริงทันทีหลัง mount บนเบราว์เซอร์
  const fixedIdsKey = fixedQuestionIds ? fixedQuestionIds.join(',') : '';
  const [preparedQuestions, setPreparedQuestions] = useState<PreparedQuestion[]>(() => buildPrepared(false));

  useEffect(() => {
    setPreparedQuestions(buildPrepared(true));
    setSelected({});
    setSubmitted(false);
  }, [lessonId, questions, fixedIdsKey]);

  const score = preparedQuestions.filter(
    (item) => selected[item.question.id] === item.question.correct
  ).length;

  const handleSubmit = () => {
    setSubmitted(true);
    const key = (lessonId.split('-')[1] || 'L1') as 'L1' | 'L2' | 'L3' | 'L4';
    const store = getProgressStore(resolvedModuleId);
    const cur = store.load();
    store.save({
      var_lesson_scores: {
        ...cur.var_lesson_scores,
        [key]: Math.max(cur.var_lesson_scores[key] ?? 0, score * 10),
      },
    });
  };

  return (
    <div className="w-full space-y-3">
      {preparedQuestions.map(({ question: q, shuffledChoices }, idx) => (
        <div key={q.id} className="rounded-xl border border-slate-300 bg-white p-3.5 sm:p-4 shadow-sm space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
              {uiT('ข้อ {0}.', idx + 1)} <InlineMarkdown text={lang === 'en' ? (q.questionEn || q.question) : q.question} />
            </div>
            {showQuestionId && (
              <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-600">
                {q.id}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {shuffledChoices.map(({ key, label }, choiceIdx) => {
              const displayLetter = String.fromCharCode(65 + choiceIdx);
              const picked = selected[q.id] === key;
              const isRight = q.correct === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => !submitted && setSelected((prev) => ({ ...prev, [q.id]: key }))}
                  className={`rounded-lg border px-3 py-2 text-left text-xs sm:text-sm transition cursor-pointer ${
                    submitted
                      ? isRight
                        ? 'border-emerald-500 bg-emerald-50 font-bold text-emerald-900 shadow-xs'
                        : picked
                          ? 'border-rose-500 bg-rose-50 text-rose-900'
                          : 'border-slate-200 bg-slate-50 text-slate-500'
                      : picked
                        ? 'border-sky-600 bg-sky-50 font-bold text-sky-900 shadow-xs ring-1 ring-sky-300'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <strong className="mr-1 text-slate-900">{displayLetter})</strong>{' '}
                  <InlineMarkdown text={lang === 'en' ? (q.choicesEn?.[key] || label) : label} />
                </button>
              );
            })}
          </div>
          {submitted && (
            <div className="rounded-lg bg-sky-50/80 p-2.5 text-xs sm:text-sm text-slate-800 border border-sky-200">
              <strong className="text-sky-900">{uiT('เฉลย:')}</strong>{' '}
              <InlineMarkdown text={lang === 'en' ? (q.explanationEn || q.explanation) : q.explanation} />
            </div>
          )}
        </div>
      ))}

      <div className="flex items-center justify-between gap-3 pt-1">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-lg bg-sky-700 px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-sky-700 transition"
          >
            {uiT('ส่งคำตอบแบบทดสอบความเข้าใจ')}
          </button>
        ) : (
          <span className="rounded-md bg-sky-100 px-3 py-1.5 text-xs sm:text-sm font-bold text-sky-900 border border-sky-300">
            {uiT('คะแนนที่ได้: {0} / {1} ข้อ', score, preparedQuestions.length)}
          </span>
        )}
      </div>
    </div>
  );
};