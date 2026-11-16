import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, History, Info, RotateCw } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import ProgressBar from '../components/common/ProgressBar';
import Badge from '../components/common/Badge';
import AudioControlBar from '../components/common/AudioControlBar';
import PracticeModeSelector from '../components/quiz/PracticeModeSelector';
import QuestionCard from '../components/quiz/QuestionCard';
import SentenceBuilderView from '../components/quiz/SentenceBuilderView';
import QuizSummaryCard from '../components/quiz/QuizSummaryCard';
import {
  PRACTICE_QUIZ_ITEMS,
  SENTENCE_BUILDER_ITEMS,
  VOCABULARY_CHALLENGE_ITEMS,
  PLACEMENT_TEST_QUESTIONS,
  evaluatePlacementResult,
} from '../data/quizzes';
import { DAILY_CHALLENGE_SET } from '../data/dailyChallenges';
import {
  GUIDED_FINAL_ASSESSMENT,
  buildSpacedReviewSession,
} from '../data/beginnerTrack';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningProgress } from '../hooks/useLearningProgress';

const MODE_LABELS = {
  'grammar-quiz': 'Grammar & Tenses Quiz',
  'sentence-builder': 'Sentence Builder',
  'vocab-challenge': 'Vocabulary Challenge',
  'spaced-review': 'Spaced Review (Ulasan Berkala)',
  'final-assessment': 'Final Assessment Jalur Pemula (12 Soal)',
  'placement-test': 'CEFR Placement Test (A1–C2)',
  'daily-challenge': 'Daily Mixed Mastery Challenge',
};

export default function PracticePage() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode');
  const validInitialMode = MODE_LABELS[initialMode] ? initialMode : 'grammar-quiz';

  const [activeMode, setActiveMode] = useState(validInitialMode);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [fillBlankText, setFillBlankText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [reviewItems, setReviewItems] = useState([]);
  const [lastAwardedXp, setLastAwardedXp] = useState(null);
  const sessionStartRef = useRef(Date.now());

  const {
    speak,
    repeat,
    speakSequence,
    accent,
    setAccent,
    rate,
    setRate,
    isSupported,
    audioStatusMessage,
  } = useSpeechSynthesis();

  const {
    state,
    todayDailyChallenge,
    spacedReview,
    recordQuizAttempt,
    recordGuidedCheckpoint,
    completeSpacedReview,
    completeDailyChallenge,
    recordPlacementResult,
  } = useLearningProgress();

  const spacedReviewQuestions = useMemo(
    () => buildSpacedReviewSession(spacedReview.unitIds, 3),
    [spacedReview.unitIds]
  );

  useEffect(() => {
    const modeFromUrl = searchParams.get('mode');
    if (modeFromUrl && MODE_LABELS[modeFromUrl]) {
      resetSession(modeFromUrl);
    }
  }, [searchParams]);

  const activeItems =
    activeMode === 'grammar-quiz'
      ? PRACTICE_QUIZ_ITEMS
      : activeMode === 'sentence-builder'
      ? SENTENCE_BUILDER_ITEMS
      : activeMode === 'vocab-challenge'
      ? VOCABULARY_CHALLENGE_ITEMS
      : activeMode === 'spaced-review'
      ? spacedReviewQuestions
      : activeMode === 'final-assessment'
      ? GUIDED_FINAL_ASSESSMENT.questions
      : activeMode === 'placement-test'
      ? PLACEMENT_TEST_QUESTIONS
      : DAILY_CHALLENGE_SET.questions;

  const totalQuestions = activeItems.length;
  const currentItem = activeItems[currentIndex];

  const resetSession = (nextMode = activeMode) => {
    setActiveMode(nextMode);
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setFillBlankText('');
    setIsSubmitted(false);
    setScore(0);
    setIsCompleted(false);
    setReviewItems([]);
    setLastAwardedXp(null);
    sessionStartRef.current = Date.now();
  };

  const finalizeSession = (finalScore, finalReviewItems) => {
    const elapsedSec = Math.max(
      1,
      Math.round((Date.now() - sessionStartRef.current) / 1000)
    );

    if (activeMode === 'daily-challenge') {
      const res = completeDailyChallenge({
        challengeId: DAILY_CHALLENGE_SET.id,
        score: finalScore,
        total: totalQuestions,
      });
      setLastAwardedXp(res?.alreadyCompleted ? 0 : res?.record?.xpEarned || 20);
    } else if (activeMode === 'spaced-review') {
      const res = completeSpacedReview({
        unitIds: spacedReview.unitIds,
        score: finalScore,
        total: totalQuestions,
      });
      setLastAwardedXp(res?.xpEarned ?? 0);
    } else if (activeMode === 'final-assessment') {
      const res = recordGuidedCheckpoint({
        checkpointId: 'guided-final-assessment',
        score: finalScore,
        total: totalQuestions,
      });
      setLastAwardedXp(res?.xpEarned ?? 0);
    } else if (activeMode === 'placement-test') {
      const evaluation = evaluatePlacementResult(finalScore, totalQuestions);
      recordPlacementResult({
        score: finalScore,
        total: totalQuestions,
        cefr: evaluation.cefr,
      });
      setLastAwardedXp(15);
    } else {
      const attempt = recordQuizAttempt({
        quizId: `practice-${activeMode}`,
        category: MODE_LABELS[activeMode],
        totalQuestions,
        correctAnswers: finalScore,
        timeSpentSeconds: elapsedSec,
        reviewItems: finalReviewItems,
      });
      setLastAwardedXp(attempt?.xpEarned ?? 0);
    }

    setIsCompleted(true);
  };

  const handleSubmitQuestion = () => {
    if (isSubmitted || !currentItem) return;

    const isFillBlank = currentItem.type === 'fill-blank';
    let isCorrect = false;
    let userAnswerLabel = '';
    let correctAnswerLabel = '';

    if (isFillBlank) {
      const cleaned = fillBlankText.trim();
      if (!cleaned) return;
      isCorrect = (currentItem.acceptedAnswers || []).some(
        (ans) => ans.toLowerCase() === cleaned.toLowerCase()
      );
      userAnswerLabel = cleaned;
      correctAnswerLabel = (currentItem.acceptedAnswers || []).join(' / ');
    } else {
      if (!selectedOptionId) return;
      isCorrect = selectedOptionId === currentItem.correctOptionId;
      userAnswerLabel =
        currentItem.options.find((o) => o.id === selectedOptionId)?.text || selectedOptionId;
      correctAnswerLabel =
        currentItem.options.find((o) => o.id === currentItem.correctOptionId)?.text ||
        currentItem.correctOptionId;
    }

    setIsSubmitted(true);
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setReviewItems((prev) => [
      ...prev,
      {
        prompt: currentItem.prompt,
        isCorrect,
        userAnswer: userAnswerLabel,
        correctAnswer: correctAnswerLabel,
        explanation: currentItem.explanation,
      },
    ]);
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 >= totalQuestions) {
      finalizeSession(score, reviewItems);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setFillBlankText('');
      setIsSubmitted(false);
    }
  };

  const handleCompleteSentenceBuilder = (wasCorrect) => {
    const updatedScore = wasCorrect ? score + 1 : score;
    if (wasCorrect) {
      setScore(updatedScore);
    }
    const nextReview = [
      ...reviewItems,
      {
        prompt: currentItem.translationHint,
        isCorrect: wasCorrect,
        userAnswer: wasCorrect ? currentItem.tokens.join(' ') : 'Susunan berbeda',
        correctAnswer: currentItem.tokens.join(' '),
        explanation: currentItem.explanation,
      },
    ];
    setReviewItems(nextReview);

    if (currentIndex + 1 >= totalQuestions) {
      finalizeSession(updatedScore, nextReview);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const progressValue = isCompleted
    ? 100
    : totalQuestions > 0
    ? Math.round(((currentIndex + (isSubmitted ? 1 : 0)) / totalQuestions) * 100)
    : 0;

  const placementResult =
    isCompleted && activeMode === 'placement-test'
      ? evaluatePlacementResult(score, totalQuestions)
      : null;

  const isSentenceBuilderQuestion =
    activeMode === 'sentence-builder' || currentItem?.type === 'sentence-builder';

  return (
    <div>
      <PageHeader
        eyebrow="Interactive Assessment"
        title="Practice &"
        editorialAccent="Diagnostics"
        badge="7 Modes · Spaced Review & Final"
        description="Latihan terpadu dengan plafon 30 XP anti-farming per kuis, Spaced Review berkala (+10 XP/hari), Final Assessment 4 format, serta CEFR Placement Test."
        actions={
          <AudioControlBar
            accent={accent}
            onChangeAccent={setAccent}
            rate={rate}
            onChangeRate={setRate}
            isSupported={isSupported}
            audioStatusMessage={audioStatusMessage}
          />
        }
      />

      {/* Mode Selection Cards */}
      <PracticeModeSelector
        activeMode={activeMode}
        onSelectMode={(modeId) => resetSession(modeId)}
      />

      {/* Spaced Review Empty Notice if user hasn't completed any unit yet */}
      {activeMode === 'spaced-review' && spacedReviewQuestions.length === 0 && (
        <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-white border border-[#E2E8F0] text-center space-y-2">
          <RotateCw className="w-6 h-6 text-[#4F46E5] mx-auto" />
          <h3 className="text-base font-bold text-[#0F172A]">
            Belum Ada Materi untuk Spaced Review
          </h3>
          <p className="text-xs sm:text-sm text-[#475569]">
            Selesaikan minimal 1 materi di Jalur Pemula, Basic English, Grammar, atau 16 Tenses terlebih dahulu agar sistem dapat menjadwalkan ulasan berkala.
          </p>
        </div>
      )}

      {/* Daily Challenge Already Completed Banner */}
      {activeMode === 'daily-challenge' && todayDailyChallenge && !isCompleted && (
        <div className="max-w-3xl mx-auto mb-6 p-4 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#065F46]">
          <span className="inline-flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
            <span>
              Daily Challenge hari ini ({todayDailyChallenge.dateKey}) sudah <strong>Completed</strong> ({todayDailyChallenge.score}/{todayDailyChallenge.total}). Anda boleh mengulang tanpa reward ganda.
            </span>
          </span>
          <Badge tone="emerald" mono>
            Completed Today
          </Badge>
        </div>
      )}

      {/* Placement Test Recent History Banner */}
      {activeMode === 'placement-test' && state.placementResults.length > 0 && !isCompleted && (
        <div className="max-w-3xl mx-auto mb-6 p-4 rounded-2xl bg-white border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569]">
          <span className="inline-flex items-center gap-2">
            <History className="w-4 h-4 text-[#4F46E5]" />
            <span>
              Hasil Placement Test terakhir ({state.placementResults[0].dateKey}):{' '}
              <strong className="text-[#0F172A]">
                Estimasi CEFR {state.placementResults[0].cefr} ({state.placementResults[0].percentage}%)
              </strong>
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-[11px]">
            <Info className="w-3.5 h-3.5" />
            Estimasi awal, bukan sertifikasi resmi.
          </span>
        </div>
      )}

      {/* Active Session Container */}
      {totalQuestions > 0 && (
        <div className="max-w-3xl mx-auto">
          {!isCompleted ? (
            <>
              <div className="mb-5">
                <ProgressBar
                  label={`${MODE_LABELS[activeMode]} — Soal ${
                    currentIndex + 1
                  } dari ${totalQuestions}`}
                  value={progressValue}
                  tone="indigo"
                />
              </div>

              {isSentenceBuilderQuestion ? (
                <SentenceBuilderView
                  item={currentItem}
                  onCompleteQuestion={handleCompleteSentenceBuilder}
                  isLastQuestion={currentIndex + 1 === totalQuestions}
                />
              ) : (
                <QuestionCard
                  question={currentItem}
                  selectedOptionId={selectedOptionId}
                  fillBlankText={fillBlankText}
                  isSubmitted={isSubmitted}
                  onSelectOption={setSelectedOptionId}
                  onChangeFillBlank={setFillBlankText}
                  onSubmit={handleSubmitQuestion}
                  onNext={handleNextQuestion}
                  isLastQuestion={currentIndex + 1 === totalQuestions}
                  onSpeak={speak}
                  onRepeat={repeat}
                  onSpeakSequence={speakSequence}
                />
              )}
            </>
          ) : (
            <div className="space-y-4">
              {lastAwardedXp !== null && (
                <div className="max-w-2xl mx-auto p-3.5 rounded-2xl bg-[#4F46E5]/8 border border-[#4F46E5]/20 text-center text-xs font-medium text-[#4F46E5]">
                  {lastAwardedXp > 0
                    ? `Tersimpan ke LocalStorage! Anda memperoleh +${lastAwardedXp} XP pada sesi ini.`
                    : 'Progres tersimpan! (Plafon XP untuk sesi/kuis ini telah tercapai atau sudah diselesaikan hari ini).'}
                </div>
              )}
              <QuizSummaryCard
                modeTitle={MODE_LABELS[activeMode]}
                score={score}
                total={totalQuestions}
                reviewItems={reviewItems}
                placementResult={placementResult}
                onRestart={() => resetSession(activeMode)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
