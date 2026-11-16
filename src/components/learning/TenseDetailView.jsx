import React, { useState, useEffect } from 'react';
import {
  Volume2,
  Terminal,
  Clock,
  CheckCircle2,
  HelpCircle,
  MinusCircle,
  Target,
  AlertTriangle,
  GitCompare,
  XCircle,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  PlayCircle,
} from 'lucide-react';
import Badge from '../common/Badge';
import TenseTimeline from './TenseTimeline';
import { getLevelBadgeTone } from '../../utils/formatters';
import { useLearningStorage } from '../../context/LearningStorageContext';

export default function TenseDetailView({ tense, onSpeak, speakingText }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedQuestions, setCheckedQuestions] = useState({});
  const [showQuiz, setShowQuiz] = useState(false);

  const {
    state,
    completeLessonWithMastery,
    markLessonInProgress,
    toggleBookmarkLesson,
  } = useLearningStorage();

  useEffect(() => {
    setSelectedAnswers({});
    setCheckedQuestions({});
    setShowQuiz(false);
  }, [tense?.id]);

  if (!tense) return null;

  const isMastered = state.masteredLessons.includes(tense.id);
  const isCompleted = state.completedLessons.includes(tense.id);
  const isInProgress = state.inProgressLessons.includes(tense.id);
  const isBookmarked = state.bookmarkedLessons.includes(tense.id);

  const levelTone = getLevelBadgeTone(tense.level);

  const formulaRows = [
    {
      key: 'affirmative',
      label: 'Positif (+)',
      formula: tense.formulas.affirmative,
      example: tense.examples.affirmative,
      translation: tense.examples.affirmativeId,
      icon: CheckCircle2,
      toneClass: 'text-[#047857] bg-[#10B981]/10 border-[#10B981]/25',
    },
    {
      key: 'negative',
      label: 'Negatif (–)',
      formula: tense.formulas.negative,
      example: tense.examples.negative,
      translation: tense.examples.negativeId,
      icon: MinusCircle,
      toneClass: 'text-[#BE123C] bg-[#F43F5E]/10 border-[#F43F5E]/25',
    },
    {
      key: 'interrogative',
      label: 'Interogatif (?)',
      formula: tense.formulas.interrogative,
      example: tense.examples.interrogative,
      translation: tense.examples.interrogativeId,
      icon: HelpCircle,
      toneClass: 'text-[#4F46E5] bg-[#4F46E5]/10 border-[#4F46E5]/25',
    },
  ];

  const handleSelectAnswer = (qId, optId) => {
    if (checkedQuestions[qId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optId }));
  };

  const handleCheckAnswer = (qId) => {
    if (!selectedAnswers[qId]) return;
    setCheckedQuestions((prev) => ({ ...prev, [qId]: true }));
  };

  return (
    <section
      aria-label={`Detailed blueprint for ${tense.name}`}
      className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#0F172A] text-white">
              {tense.code}
            </span>
            <Badge tone="indigo">{tense.group} Timeframe</Badge>
            <Badge tone={levelTone} mono>
              {tense.level}
            </Badge>
          </div>
          <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
            {tense.name}
          </h2>
          <p className="text-sm text-[#475569] mt-1 leading-relaxed">
            {tense.summary}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const pool = tense.quiz || [];
                const totalQ = pool.length;
                const correctQ = pool.filter(
                  (q) => selectedAnswers[q.id] === q.correctOptionId
                ).length;
                const scorePercent = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 0;
                completeLessonWithMastery({
                  lessonId: tense.id,
                  lessonType: 'tense',
                  questionCount: totalQ,
                  scorePercent,
                });
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-[#10B981]/15 text-[#047857] border border-[#10B981]/30'
                  : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                {isMastered
                  ? 'Mastered · Review'
                  : isCompleted
                  ? 'Completed · Review'
                  : 'Mark as Completed (+20 XP)'}
              </span>
            </button>

            {!isCompleted && (
              <button
                type="button"
                onClick={() => markLessonInProgress(tense.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  isInProgress
                    ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
              >
                <PlayCircle className="w-3.5 h-3.5" />
                <span>{isInProgress ? 'In Progress' : 'In Progress'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => toggleBookmarkLesson(tense.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                  : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
          </div>
        </div>

        {/* Time Markers */}
        <div className="bg-[#FAF9F5] border border-[#E2E8F0] rounded-xl p-3.5 shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#475569] mb-2">
            <Clock className="w-3.5 h-3.5 text-[#4F46E5]" />
            <span>Time Signals</span>
          </div>
          <div className="flex flex-wrap gap-1.5 max-w-xs">
            {tense.timeMarkers.map((marker) => (
              <span
                key={marker}
                className="font-mono text-xs bg-white border border-[#E2E8F0] text-[#0F172A] px-2 py-0.5 rounded-md"
              >
                {marker}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Explanation & Learning Objectives */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 p-5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
            <BookOpen className="w-4 h-4" />
            <span>Penjelasan & Konsep Penggunaan</span>
          </div>
          <p className="text-sm text-[#0F172A] leading-relaxed">
            {tense.explanation}
          </p>
          {tense.functions && (
            <div className="pt-2 space-y-1.5">
              <span className="text-xs font-bold text-[#0F172A] block">
                Fungsi & Situasi Nyata:
              </span>
              <ul className="space-y-1 text-xs text-[#475569]">
                {tense.functions.map((fn, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#4F46E5] font-bold">•</span>
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          {tense.objectives && (
            <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#047857] mb-2.5">
                <Target className="w-4 h-4 text-[#10B981]" />
                <span>Learning Objectives</span>
              </div>
              <ul className="space-y-2">
                {tense.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#0F172A]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tense.verbalNominalPatterns && (
            <div className="p-5 rounded-2xl bg-[#0F172A] text-[#FAF9F5] space-y-2 text-xs">
              <span className="font-mono uppercase tracking-wider text-[#10B981] block">
                Pola Verbal & Nominal
              </span>
              <p>
                <strong className="text-white">Verbal:</strong>{' '}
                <span className="text-[#CBD5E1] font-mono">{tense.verbalNominalPatterns.verbal}</span>
              </p>
              <p>
                <strong className="text-white">Nominal:</strong>{' '}
                <span className="text-[#CBD5E1] font-mono">{tense.verbalNominalPatterns.nominal}</span>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Area Timeline */}
      <div>
        <TenseTimeline
          group={tense.group}
          aspect={tense.aspect}
          name={tense.name}
        />
        {tense.timelineNote && (
          <p className="text-xs text-[#475569] mt-2 px-1">
            <strong className="text-[#0F172A]">Catatan Linimasa:</strong> {tense.timelineNote}
          </p>
        )}
      </div>

      {/* Area Formula & Area Contoh Kalimat */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Terminal className="w-4 h-4 text-[#4F46E5]" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
            Rumus & Contoh Kalimat (+ / – / ?)
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {formulaRows.map((row) => {
            const RowIcon = row.icon;
            const isSpeaking = speakingText === row.example;
            return (
              <div
                key={row.key}
                className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${row.toneClass}`}
                    >
                      <RowIcon className="w-3.5 h-3.5" />
                      {row.label}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSpeak && onSpeak(row.example)}
                      aria-label={`Listen to ${row.label} example`}
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        isSpeaking
                          ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                          : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-[#0F172A] text-white font-mono text-xs mb-3">
                    {row.formula}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0]">
                  <p className="text-xs sm:text-sm text-[#0F172A] font-medium leading-relaxed">
                    “{row.example}”
                  </p>
                  {row.translation && (
                    <p className="text-xs text-[#475569] mt-1">{row.translation}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {tense.examples.nominalExample && (
          <div className="mt-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div>
              <span className="font-mono font-bold text-[#4F46E5] mr-2">Contoh Nominal:</span>
              <span className="font-semibold text-[#0F172A]">“{tense.examples.nominalExample}”</span>
              <span className="text-[#475569] ml-2">— {tense.examples.nominalExampleId}</span>
            </div>
            <button
              type="button"
              onClick={() => onSpeak && onSpeak(tense.examples.nominalExample)}
              className="p-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] self-start sm:self-center cursor-pointer"
              aria-label="Listen to nominal example"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Common Mistakes & Tense Comparisons */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {tense.commonMistakes && tense.commonMistakes.length > 0 && (
          <div className="p-5 rounded-2xl bg-[#F43F5E]/5 border border-[#F43F5E]/20 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#BE123C]">
              <AlertTriangle className="w-4 h-4" />
              <span>Common Mistakes</span>
            </div>
            {tense.commonMistakes.map((m, idx) => (
              <div key={idx} className="text-xs space-y-1">
                <p className="text-[#BE123C]">✕ {m.wrong}</p>
                <p className="text-[#047857] font-semibold">✓ {m.right}</p>
                <p className="text-[#475569]">{m.explanation}</p>
              </div>
            ))}
          </div>
        )}

        {tense.comparisons && tense.comparisons.length > 0 && (
          <div className="p-5 rounded-2xl bg-[#4F46E5]/5 border border-[#4F46E5]/20 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
              <GitCompare className="w-4 h-4" />
              <span>Perbandingan dengan Tense Mirip</span>
            </div>
            {tense.comparisons.map((c, idx) => (
              <div key={idx} className="text-xs space-y-1">
                <p className="font-bold text-[#0F172A]">{c.versus}</p>
                <p className="text-[#475569] leading-relaxed">{c.difference}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive 5-Question Tense Quiz */}
      {tense.quiz && tense.quiz.length > 0 && (
        <div className="pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                Latihan Tense ({tense.quiz.length} Soal)
              </h3>
              <p className="text-xs text-[#475569]">
                Uji pemahaman Anda pada {tense.name} dengan validasi dan penjelasan langsung.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowQuiz((prev) => !prev)}
              className="px-4 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-semibold hover:bg-[#1E293B] transition-colors cursor-pointer shrink-0"
            >
              {showQuiz ? 'Sembunyikan Latihan' : `Mulai Latihan (${tense.quiz.length} Soal)`}
            </button>
          </div>

          {showQuiz && (
            <div className="space-y-4">
              {tense.quiz.map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                const isChecked = Boolean(checkedQuestions[q.id]);
                const isCorrect = chosen === q.correctOptionId;

                return (
                  <div
                    key={q.id}
                    className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-3"
                  >
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {qIdx + 1}. {q.prompt}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => {
                        const isSelected = chosen === opt.id;
                        const isRight = opt.id === q.correctOptionId;
                        let style = 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#4F46E5]';
                        if (!isChecked && isSelected) {
                          style = 'bg-[#4F46E5]/10 border-[#4F46E5] font-semibold';
                        } else if (isChecked) {
                          if (isRight) style = 'bg-[#10B981]/12 border-[#10B981] text-[#065F46] font-semibold';
                          else if (isSelected) style = 'bg-[#F43F5E]/10 border-[#F43F5E] text-[#9F1239]';
                          else style = 'bg-white/60 border-[#E2E8F0] text-[#475569] opacity-70';
                        }
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={isChecked}
                            onClick={() => handleSelectAnswer(q.id, opt.id)}
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${style}`}
                          >
                            <span>
                              <strong className="font-mono uppercase mr-1.5">{opt.id}.</strong>
                              {opt.text}
                            </span>
                            {isChecked && isRight && <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />}
                            {isChecked && isSelected && !isRight && <XCircle className="w-4 h-4 text-[#F43F5E] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                    {!isChecked ? (
                      <button
                        type="button"
                        disabled={!chosen}
                        onClick={() => handleCheckAnswer(q.id)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#4F46E5] text-white text-xs font-medium disabled:opacity-40 cursor-pointer"
                      >
                        Periksa Jawaban
                      </button>
                    ) : (
                      <div
                        className={`p-3 rounded-xl text-xs border ${
                          isCorrect
                            ? 'bg-[#10B981]/10 border-[#10B981]/30 text-[#065F46]'
                            : 'bg-[#F59E0B]/10 border-[#F59E0B]/30 text-[#92400E]'
                        }`}
                      >
                        <strong>{isCorrect ? 'Benar!' : 'Kurang tepat.'}</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
