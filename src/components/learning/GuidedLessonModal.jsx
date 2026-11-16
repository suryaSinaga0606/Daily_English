import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Volume2,
  RotateCw,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  BookOpen,
  AlertTriangle,
  Target,
  Award,
  Square,
  MessageSquareHeart,
  Terminal,
} from 'lucide-react';
import Modal from '../common/Modal';
import Badge from '../common/Badge';
import Button from '../common/Button';
import AudioControlBar from '../common/AudioControlBar';
import {
  GUIDED_STEPS,
  GUIDED_PHASES,
  CHECKPOINT_QUIZZES,
  findCurriculumItemById,
} from '../../data/beginnerTrack';
import { VOCABULARY_BANK } from '../../data/vocabulary';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { useLearningStorage } from '../../context/LearningStorageContext';

export default function GuidedLessonModal({
  isOpen,
  onClose,
  initialStepCode = '1.1',
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedQuestions, setCheckedQuestions] = useState({});
  const [checkpointResult, setCheckpointResult] = useState(null);

  const {
    speak,
    repeat,
    speakSequence,
    stop,
    speakingText,
    activeLineIndex,
    accent,
    setAccent,
    rate,
    setRate,
    isSupported,
    audioStatusMessage,
  } = useSpeechSynthesis();

  const {
    state,
    completeLessonWithMastery,
    markLessonInProgress,
    toggleMasteredVocab,
    recordGuidedCheckpoint,
  } = useLearningStorage();

  useEffect(() => {
    if (!isOpen) {
      stop();
      return;
    }
    const foundIdx = GUIDED_STEPS.findIndex((s) => s.stepCode === initialStepCode);
    setStepIndex(foundIdx >= 0 ? foundIdx : 0);
  }, [isOpen, initialStepCode, stop]);

  useEffect(() => {
    setSelectedAnswers({});
    setCheckedQuestions({});
    setCheckpointResult(null);
    stop();

    const current = GUIDED_STEPS[stepIndex];
    if (isOpen && current?.type === 'unit' && current.lessonIds?.length) {
      for (const id of current.lessonIds) {
        markLessonInProgress(id);
      }
    }
  }, [stepIndex, isOpen, markLessonInProgress, stop]);

  const step = GUIDED_STEPS[stepIndex] || GUIDED_STEPS[0];
  const phase = GUIDED_PHASES.find((p) => p.id === step.phaseId);
  const hasPrev = stepIndex > 0;
  const hasNext = stepIndex < GUIDED_STEPS.length - 1;

  const linkedLessons = (step.lessonIds || [])
    .map((id) => findCurriculumItemById(id))
    .filter(Boolean);

  const linkedVocab = (step.vocabIds || [])
    .map((vid) => VOCABULARY_BANK.find((v) => v.id === vid))
    .filter(Boolean);

  const isUnitCompleted =
    step.type === 'unit' &&
    step.lessonIds?.length > 0 &&
    step.lessonIds.every((id) => state.completedLessons.includes(id));

  const isUnitMastered =
    step.type === 'unit' &&
    step.lessonIds?.length > 0 &&
    step.lessonIds.every((id) => state.masteredLessons.includes(id));

  const checkpointMeta = step.checkpointId
    ? state.guidedCheckpoints?.[step.checkpointId]
    : null;

  const handleSelectOption = (qId, optId) => {
    if (checkedQuestions[qId] || checkpointResult) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optId }));
  };

  const handleCheckUnitQuestion = (qId) => {
    if (!selectedAnswers[qId]) return;
    setCheckedQuestions((prev) => ({ ...prev, [qId]: true }));
  };

  const handleCompleteUnit = (advanceAfter = false) => {
    // Compute quiz score from primary lesson if checked
    const primaryLesson = linkedLessons[0];
    const unitQuiz = primaryLesson?.quiz || primaryLesson?.comprehensionQuiz || [];
    const totalQ = unitQuiz.length;
    const correctQ = unitQuiz.filter(
      (q) => selectedAnswers[q.id] === q.correctOptionId
    ).length;
    const scorePercent = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 0;

    for (const lid of step.lessonIds || []) {
      completeLessonWithMastery({
        lessonId: lid,
        lessonType: step.lessonType || 'basic',
        questionCount: totalQ,
        scorePercent,
      });
    }

    if (advanceAfter && hasNext) {
      setStepIndex((prev) => prev + 1);
    }
  };

  const handleSubmitCheckpoint = (questions) => {
    const total = questions.length;
    const correct = questions.filter(
      (q) => selectedAnswers[q.id] === q.correctOptionId
    ).length;

    const checkedMap = {};
    questions.forEach((q) => {
      checkedMap[q.id] = true;
    });
    setCheckedQuestions(checkedMap);

    const res = recordGuidedCheckpoint({
      checkpointId: step.checkpointId,
      score: correct,
      total,
    });

    setCheckpointResult({
      score: correct,
      total,
      scorePercent: res.scorePercent,
      passed: res.passed,
      xpEarned: res.xpEarned,
    });
  };

  const handleRetryCheckpoint = () => {
    setSelectedAnswers({});
    setCheckedQuestions({});
    setCheckpointResult(null);
  };

  const checkpointQuiz = step.checkpointId ? CHECKPOINT_QUIZZES[step.checkpointId] : null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        stop();
        onClose();
      }}
      title={`Langkah ${step.stepCode}: ${step.title}`}
      subtitle={phase ? `${phase.title} · ${phase.subtitle}` : step.summary}
      maxWidth="max-w-3xl"
      badge={
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="indigo" mono>
            Step {stepIndex + 1} / {GUIDED_STEPS.length}
          </Badge>
          {isUnitMastered && <Badge tone="emerald">Mastered</Badge>}
          {!isUnitMastered && isUnitCompleted && <Badge tone="emerald">Completed</Badge>}
          {checkpointMeta?.mastered && <Badge tone="emerald">Checkpoint Mastered</Badge>}
        </div>
      }
    >
      {/* Top Audio Controls & Learning Outcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
        <div className="flex items-start gap-2 text-xs text-[#065F46]">
          <Target className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
          <span>
            <strong>Target Langkah Ini:</strong> {step.learningOutcome}
          </span>
        </div>
        <AudioControlBar
          accent={accent}
          onChangeAccent={setAccent}
          rate={rate}
          onChangeRate={setRate}
          isSupported={isSupported}
          audioStatusMessage={audioStatusMessage}
          compact
        />
      </div>

      {/* =================================================================== */}
      {/* TYPE 1: LEARNING UNIT CONTENT */}
      {/* =================================================================== */}
      {step.type === 'unit' && (
        <div className="space-y-5">
          {/* Polite Primer if available (e.g. Ordering Coffee) */}
          {step.politePrimer && step.politePrimer.length > 0 && (
            <div className="p-4 rounded-2xl bg-[#4F46E5]/8 border border-[#4F46E5]/25 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
                <MessageSquareHeart className="w-4 h-4" />
                <span>Ungkapan Sopan Kunci (Pelajari Sebelum Dialog)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {step.politePrimer.map((p, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-[#E2E8F0] text-xs space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <strong className="font-mono text-[#0F172A]">“{p.phrase}”</strong>
                      <button
                        type="button"
                        onClick={() => repeat(p.phrase)}
                        aria-label={`Putar ulang ${p.phrase}`}
                        className="p-1 rounded-md text-[#4F46E5] hover:bg-[#FAF9F5] cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[#475569]">{p.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Main Curriculum Units */}
          {linkedLessons.map((lesson) => {
            const isDialogue = Array.isArray(lesson.dialogue);
            const seqKey = `guided-seq-${lesson.id}`;
            const isPlayingAll = speakingText === seqKey;

            return (
              <div key={lesson.id} className="p-5 rounded-2xl bg-white border border-[#E2E8F0] space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
                    <BookOpen className="w-4 h-4" />
                    <span>{lesson.title || lesson.name}</span>
                  </div>
                  {lesson.cefr && (
                    <Badge tone="slate" mono size="xs">
                      CEFR {lesson.cefr}
                    </Badge>
                  )}
                </div>

                {/* Explanation */}
                <p className="text-sm text-[#0F172A] leading-relaxed">
                  {lesson.explanation || lesson.summary}
                </p>

                {/* Formula */}
                {(lesson.formula || lesson.formulas?.affirmative) && (
                  <div className="p-3.5 rounded-xl bg-[#0F172A] text-[#FAF9F5] font-mono text-xs flex items-start gap-2">
                    <Terminal className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span>
                      {lesson.formula ||
                        `(+) ${lesson.formulas.affirmative}  |  (-) ${lesson.formulas.negative}  |  (?) ${lesson.formulas.interrogative}`}
                    </span>
                  </div>
                )}

                {/* Examples for Basic/Grammar/Tenses */}
                {!isDialogue && Array.isArray(lesson.examples) && (
                  <div className="space-y-2">
                    {lesson.examples.map((ex, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] text-xs space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#0F172A]">“{ex.en}”</span>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => repeat(ex.en)}
                              aria-label="Putar ulang contoh"
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#4F46E5] text-[11px] text-[#4F46E5] cursor-pointer"
                            >
                              <RotateCw className="w-3 h-3" />
                              <span>Ulangi</span>
                            </button>
                          </div>
                        </div>
                        <p className="text-[#475569]">{ex.id}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Examples for Tenses object */}
                {!isDialogue && lesson.examples?.affirmative && (
                  <div className="space-y-2 text-xs">
                    {[
                      { label: '+', en: lesson.examples.affirmative, id: lesson.examples.affirmativeId },
                      { label: '-', en: lesson.examples.negative, id: lesson.examples.negativeId },
                      { label: '?', en: lesson.examples.interrogative, id: lesson.examples.interrogativeId },
                    ].map((row) => (
                      <div key={row.label} className="p-3 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#0F172A]">
                            <strong className="font-mono text-[#4F46E5] mr-1.5">({row.label})</strong>
                            “{row.en}”
                          </span>
                          <button
                            type="button"
                            onClick={() => repeat(row.en)}
                            aria-label={`Ulangi contoh ${row.label}`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-[#E2E8F0] text-[11px] text-[#4F46E5] cursor-pointer shrink-0"
                          >
                            <RotateCw className="w-3 h-3" />
                            <span>Ulangi</span>
                          </button>
                        </div>
                        <p className="text-[#475569]">{row.id}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Two-Speaker Dialogue Player */}
                {isDialogue && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F172A]">
                        Dialog ({lesson.setting})
                      </span>
                      <Button
                        variant={isPlayingAll ? 'secondary' : 'primary'}
                        size="sm"
                        icon={isPlayingAll ? Square : Volume2}
                        iconPosition="left"
                        onClick={() => {
                          if (isPlayingAll) stop();
                          else speakSequence(lesson.dialogue.map((d) => d.en), seqKey);
                        }}
                      >
                        {isPlayingAll ? 'Stop Dialog' : 'Putar Semua Dialog'}
                      </Button>
                    </div>

                    {lesson.dialogue.map((line, idx) => {
                      const isActiveLine = isPlayingAll && activeLineIndex === idx;
                      return (
                        <div
                          key={idx}
                          className={`p-3 rounded-xl border text-xs space-y-1 transition-all ${
                            isActiveLine
                              ? 'bg-[#4F46E5]/8 border-[#4F46E5]'
                              : 'bg-[#FAF9F5] border-[#E2E8F0]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-[#4F46E5]">{line.speaker}</span>
                            <button
                              type="button"
                              onClick={() => repeat(line.en)}
                              aria-label={`Ulangi baris ${line.speaker}`}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#E2E8F0] text-[11px] text-[#475569] hover:text-[#4F46E5] cursor-pointer"
                            >
                              <RotateCw className="w-3 h-3" />
                              <span>Ulangi</span>
                            </button>
                          </div>
                          <p className="text-sm font-medium text-[#0F172A]">{line.en}</p>
                          <p className="text-[#475569]">{line.id}</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Common Mistake Highlight */}
                {lesson.commonMistakes?.[0] && (
                  <div className="p-3.5 rounded-xl bg-[#F43F5E]/5 border border-[#F43F5E]/20 text-xs space-y-1">
                    <span className="font-bold text-[#BE123C] inline-flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Hindari Kesalahan Ini:
                    </span>
                    <p className="text-[#475569]">
                      ✕ {lesson.commonMistakes[0].wrong} →{' '}
                      <strong className="text-[#047857]">✓ {lesson.commonMistakes[0].right}</strong>
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {/* Integrated Vocabulary Cards (Tulisan · Bunyi IPA · Arti + Audio/Repeat) */}
          {(linkedVocab.length > 0 || (step.inlineLexicon && step.inlineLexicon.length > 0)) && (
            <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#4F46E5]" />
                  Kosakata Kunci Langkah Ini (Tulisan · Bunyi · Arti)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {linkedVocab.map((v) => {
                  const isMasteredV = state.masteredVocabulary.includes(v.id);
                  return (
                    <div key={v.id} className="p-3.5 rounded-xl bg-white border border-[#E2E8F0] text-xs space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <strong className="text-sm text-[#0F172A] mr-1.5">{v.word}</strong>
                          <span className="font-mono text-[#4F46E5]">{v.phonetic}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => repeat(v.word)}
                            aria-label={`Ulangi ${v.word}`}
                            className="p-1.5 rounded-lg bg-[#FAF9F5] border border-[#E2E8F0] text-[#4F46E5] cursor-pointer"
                          >
                            <RotateCw className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleMasteredVocab(v.id)}
                            className={`px-2 py-1 rounded-lg text-[10px] font-semibold border cursor-pointer ${
                              isMasteredV
                                ? 'bg-[#10B981]/12 text-[#047857] border-[#10B981]/30'
                                : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0]'
                            }`}
                          >
                            {isMasteredV ? 'Dikuasai' : 'Tandai'}
                          </button>
                        </div>
                      </div>
                      <p className="font-medium text-[#0F172A]">{v.meaningId}</p>
                      <p className="text-[#475569] italic">“{v.example}”</p>
                    </div>
                  );
                })}

                {(step.inlineLexicon || []).map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white border border-[#E2E8F0] text-xs space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <strong className="text-sm text-[#0F172A] mr-1.5">{item.word}</strong>
                        <span className="font-mono text-[#4F46E5]">{item.phonetic}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => repeat(item.word)}
                        aria-label={`Ulangi ${item.word}`}
                        className="p-1.5 rounded-lg bg-[#FAF9F5] border border-[#E2E8F0] text-[#4F46E5] cursor-pointer"
                      >
                        <RotateCw className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="font-medium text-[#0F172A]">{item.meaningId}</p>
                    <p className="text-[#475569] italic">“{item.example}”</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 1-Minute Real-Life Practice Prompt */}
          {step.practicePrompt && (
            <div className="p-4 rounded-2xl bg-[#10B981]/8 border border-[#10B981]/25 text-xs text-[#065F46]">
              <strong>Tantangan Praktik 1 Menit:</strong> {step.practicePrompt}
            </div>
          )}

          {/* Inline Comprehension Check from primary lesson */}
          {(() => {
            const primary = linkedLessons[0];
            const quizPool = primary?.quiz || primary?.comprehensionQuiz || [];
            if (!quizPool.length) return null;
            const visiblePool = quizPool.slice(0, 5);
            return (
              <div className="space-y-3 pt-2 border-t border-[#E2E8F0]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  Cek Pemahaman ({visiblePool.length} Soal)
                  {visiblePool.length >= 5 && (
                    <span className="ml-2 text-[#047857] font-normal normal-case">
                      (Skor ≥ 80% otomatis meraih status Mastered)
                    </span>
                  )}
                </h4>
                {visiblePool.map((q, qIdx) => {
                  const chosen = selectedAnswers[q.id];
                  const isChecked = Boolean(checkedQuestions[q.id]);
                  const isCorrect = chosen === q.correctOptionId;
                  return (
                    <div key={q.id} className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-2.5 text-xs">
                      <p className="font-semibold text-[#0F172A] text-sm">
                        {qIdx + 1}. {q.prompt}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt) => {
                          const isSel = chosen === opt.id;
                          const isRight = opt.id === q.correctOptionId;
                          let cls = 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#4F46E5]';
                          if (!isChecked && isSel) cls = 'bg-[#4F46E5]/10 border-[#4F46E5] font-semibold';
                          else if (isChecked) {
                            if (isRight) cls = 'bg-[#10B981]/12 border-[#10B981] text-[#065F46] font-semibold';
                            else if (isSel) cls = 'bg-[#F43F5E]/10 border-[#F43F5E] text-[#9F1239]';
                          }
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={isChecked}
                              onClick={() => handleSelectOption(q.id, opt.id)}
                              className={`text-left px-3 py-2 rounded-xl border flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                            >
                              <span>
                                <strong className="font-mono uppercase mr-1">{opt.id}.</strong>
                                {opt.text}
                              </span>
                              {isChecked && isRight && <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />}
                              {isChecked && isSel && !isRight && <XCircle className="w-3.5 h-3.5 text-[#F43F5E]" />}
                            </button>
                          );
                        })}
                      </div>
                      {!isChecked ? (
                        <button
                          type="button"
                          disabled={!chosen}
                          onClick={() => handleCheckUnitQuestion(q.id)}
                          className="px-3 py-1.5 rounded-lg bg-[#0F172A] text-white font-medium disabled:opacity-40 cursor-pointer"
                        >
                          Periksa Jawaban
                        </button>
                      ) : (
                        <p className={isCorrect ? 'text-[#047857]' : 'text-[#B45309]'}>
                          <strong>{isCorrect ? 'Benar!' : 'Kurang tepat.'}</strong> {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}

      {/* =================================================================== */}
      {/* TYPE 2: CHECKPOINT EVALUATION (SOFT LEARNING GATE) */}
      {/* =================================================================== */}
      {step.type === 'checkpoint' && checkpointQuiz && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] text-xs text-[#475569]">
            <strong className="text-[#0F172A] block mb-1">{checkpointQuiz.title}</strong>
            <span>{checkpointQuiz.subtitle} — Jawab semua 5 soal lalu klik Selesaikan Checkpoint.</span>
          </div>

          {checkpointQuiz.questions.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isChecked = Boolean(checkedQuestions[q.id]);
            return (
              <div key={q.id} className="p-4 rounded-2xl bg-white border border-[#E2E8F0] space-y-2.5 text-xs">
                <p className="font-semibold text-sm text-[#0F172A]">
                  {qIdx + 1}. {q.prompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const isSel = chosen === opt.id;
                    const isRight = opt.id === q.correctOptionId;
                    let cls = 'bg-[#FAF9F5] border-[#E2E8F0] text-[#0F172A] hover:border-[#4F46E5]';
                    if (!isChecked && isSel) cls = 'bg-[#4F46E5]/10 border-[#4F46E5] font-semibold';
                    else if (isChecked) {
                      if (isRight) cls = 'bg-[#10B981]/12 border-[#10B981] text-[#065F46] font-semibold';
                      else if (isSel) cls = 'bg-[#F43F5E]/10 border-[#F43F5E] text-[#9F1239]';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isChecked}
                        onClick={() => handleSelectOption(q.id, opt.id)}
                        className={`text-left px-3 py-2.5 rounded-xl border flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <span>
                          <strong className="font-mono uppercase mr-1">{opt.id}.</strong>
                          {opt.text}
                        </span>
                        {isChecked && isRight && <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />}
                        {isChecked && isSel && !isRight && <XCircle className="w-3.5 h-3.5 text-[#F43F5E]" />}
                      </button>
                    );
                  })}
                </div>
                {isChecked && (
                  <p className="text-[#475569]">{q.explanation}</p>
                )}
              </div>
            );
          })}

          {!checkpointResult ? (
            <div className="flex justify-end">
              <Button
                variant="primary"
                disabled={
                  Object.keys(selectedAnswers).filter((k) =>
                    checkpointQuiz.questions.some((q) => q.id === k)
                  ).length < checkpointQuiz.questions.length
                }
                onClick={() => handleSubmitCheckpoint(checkpointQuiz.questions)}
              >
                Selesaikan Checkpoint (5 Soal)
              </Button>
            </div>
          ) : (
            <div
              className={`p-5 rounded-2xl border space-y-3 ${
                checkpointResult.passed
                  ? 'bg-[#10B981]/10 border-[#10B981]/35'
                  : 'bg-[#F59E0B]/10 border-[#F59E0B]/35'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm text-[#0F172A]">
                  {checkpointResult.passed
                    ? 'Passed / Mastered!'
                    : 'Belum Mastered — Disarankan Meninjau Ulang'}
                </span>
                <Badge tone={checkpointResult.passed ? 'emerald' : 'amber'} mono>
                  Skor: {checkpointResult.score}/{checkpointResult.total} ({checkpointResult.scorePercent}%)
                </Badge>
              </div>
              <p className="text-xs text-[#475569]">
                {checkpointResult.passed
                  ? `Selamat! Anda lulus checkpoint fase ini (+${checkpointResult.xpEarned} XP).`
                  : `Skor Anda ${checkpointResult.score}/${checkpointResult.total}. Anda disarankan mengulang materi fase ini agar pondasi lebih kuat, namun Anda tetap diperbolehkan melanjutkan.`}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {!checkpointResult.passed && (
                  <Button variant="outline" size="sm" onClick={handleRetryCheckpoint}>
                    Ulangi Checkpoint
                  </Button>
                )}
                {hasNext && (
                  <Button
                    variant="primary"
                    size="sm"
                    icon={ArrowRight}
                    onClick={() => setStepIndex((prev) => prev + 1)}
                  >
                    {checkpointResult.passed
                      ? 'Lanjut ke Fase Berikutnya'
                      : 'Tetap Lanjutkan'}
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TYPE 3: FINAL ASSESSMENT LAUNCHER */}
      {/* =================================================================== */}
      {step.type === 'final-assessment' && (
        <div className="p-6 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#4F46E5]/10 text-[#4F46E5] flex items-center justify-center mx-auto">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#0F172A]">{step.title}</h3>
          <p className="text-xs sm:text-sm text-[#475569] max-w-lg mx-auto">
            {step.summary}
          </p>
          {checkpointMeta && checkpointMeta.attempts > 0 && (
            <p className="text-xs font-mono text-[#047857]">
              Skor Terbaik Anda: {checkpointMeta.bestScorePercent}% ({checkpointMeta.mastered ? 'Mastered' : 'Belum Mastered'})
            </p>
          )}
          <div>
            <Button
              to="/practice?mode=final-assessment"
              variant="primary"
              icon={ArrowRight}
              onClick={onClose}
            >
              Mulai Final Assessment (12 Soal)
            </Button>
          </div>
        </div>
      )}

      {/* Bottom Stepper Navigation */}
      <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="outline"
          size="sm"
          icon={ArrowLeft}
          iconPosition="left"
          disabled={!hasPrev}
          onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
        >
          Sebelumnya
        </Button>

        {step.type === 'unit' && (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              icon={ArrowRight}
              onClick={() => handleCompleteUnit(true)}
            >
              {hasNext
                ? isUnitCompleted
                  ? 'Lanjut ke Langkah Berikutnya'
                  : 'Selesai & Lanjut'
                : 'Tandai Selesai'}
            </Button>
          </div>
        )}

        {step.type !== 'unit' && hasNext && (
          <Button
            variant="ghost"
            size="sm"
            icon={ArrowRight}
            onClick={() => setStepIndex((prev) => prev + 1)}
          >
            Lewati ke Langkah Berikutnya
          </Button>
        )}
      </div>
    </Modal>
  );
}
