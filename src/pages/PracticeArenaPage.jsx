import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  RotateCw,
  Flame,
  Sparkles,
  Zap,
} from 'lucide-react';
import ProgressBar from '../components/common/ProgressBar';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import AudioControlBar from '../components/common/AudioControlBar';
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

export const MODE_LABELS = {
  'grammar-quiz': 'Grammar & Tenses Quiz',
  'sentence-builder': 'Sentence Builder',
  'vocab-challenge': 'Vocabulary Challenge',
  'spaced-review': 'Spaced Review (Ulasan Berkala)',
  'final-assessment': 'Final Assessment Jalur Pemula (12 Soal)',
  'placement-test': 'CEFR Placement Test (A1–C2)',
  'daily-challenge': 'Daily Mixed Mastery Challenge',
};

// Flexible Timer: 20s for Multiple Choice & Vocab, 35s for Sentence Builder, Fill-in, and Dialogue Comprehension
const getTimeLimitForQuestion = (item) => {
  if (!item) return 20;
  if (
    item.type === 'sentence-builder' ||
    item.type === 'fill-blank' ||
    (Array.isArray(item.dialogueExcerpt) && item.dialogueExcerpt.length > 0)
  ) {
    return 35;
  }
  return 20;
};

export default function PracticeArenaPage() {
  const navigate = useNavigate();
  const { modeId } = useParams();

  const isValidMode = Boolean(modeId && MODE_LABELS[modeId]);
  const activeMode = isValidMode ? modeId : 'grammar-quiz';

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [fillBlankText, setFillBlankText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [reviewItems, setReviewItems] = useState([]);
  const [lastAwardedXp, setLastAwardedXp] = useState(null);
  const sessionStartRef = useRef(Date.now());

  // Quizizz-style Arena state
  const [isChallengeMode, setIsChallengeMode] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);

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

  const activeItems = useMemo(() => {
    switch (activeMode) {
      case 'grammar-quiz':
        return PRACTICE_QUIZ_ITEMS;
      case 'sentence-builder':
        return SENTENCE_BUILDER_ITEMS;
      case 'vocab-challenge':
        return VOCABULARY_CHALLENGE_ITEMS;
      case 'spaced-review':
        return spacedReviewQuestions;
      case 'final-assessment':
        return GUIDED_FINAL_ASSESSMENT.questions;
      case 'placement-test':
        return PLACEMENT_TEST_QUESTIONS;
      case 'daily-challenge':
        return DAILY_CHALLENGE_SET.questions;
      default:
        return [];
    }
  }, [activeMode, spacedReviewQuestions]);

  const totalQuestions = activeItems.length;
  const currentItem = activeItems[currentIndex];
  const questionTimeLimit = getTimeLimitForQuestion(currentItem);

  const resetSession = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setFillBlankText('');
    setIsSubmitted(false);
    setScore(0);
    setIsCompleted(false);
    setReviewItems([]);
    setLastAwardedXp(null);
    setStreak(0);
    setMaxStreak(0);
    setTimeLeft(getTimeLimitForQuestion(activeItems[0]));
    sessionStartRef.current = Date.now();
  };

  useEffect(() => {
    resetSession();
  }, [activeMode]);

  // Timer countdown hook for Challenge Mode
  useEffect(() => {
    if (!isChallengeMode || isSubmitted || isCompleted) return;

    setTimeLeft(questionTimeLimit);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleTimeExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIndex, isChallengeMode, isSubmitted, isCompleted, questionTimeLimit]);

  const handleTimeExpire = () => {
    if (isSubmitted || !currentItem) return;

    const isFillBlank = currentItem.type === 'fill-blank';
    let isCorrect = false;
    let userAnswerLabel = 'Waktu Habis';
    let correctAnswerLabel = '';

    if (isFillBlank) {
      const cleaned = fillBlankText.trim();
      if (cleaned) {
        isCorrect = (currentItem.acceptedAnswers || []).some(
          (ans) => ans.toLowerCase() === cleaned.toLowerCase()
        );
        userAnswerLabel = cleaned;
      }
      correctAnswerLabel = (currentItem.acceptedAnswers || []).join(' / ');
    } else {
      if (selectedOptionId) {
        isCorrect = selectedOptionId === currentItem.correctOptionId;
        userAnswerLabel =
          currentItem.options?.find((o) => o.id === selectedOptionId)?.text || selectedOptionId;
      }
      correctAnswerLabel =
        currentItem.options?.find((o) => o.id === currentItem.correctOptionId)?.text ||
        currentItem.correctOptionId ||
        '';
    }

    setIsSubmitted(true);
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setStreak((s) => {
        const next = s + 1;
        setMaxStreak((m) => Math.max(m, next));
        return next;
      });
    } else {
      setStreak(0);
    }

    setReviewItems((prev) => [
      ...prev,
      {
        prompt: currentItem.prompt || currentItem.translationHint || '',
        isCorrect,
        userAnswer: userAnswerLabel,
        correctAnswer: correctAnswerLabel,
        explanation: currentItem.explanation || 'Waktu menjawab telah habis.',
      },
    ]);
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
      setStreak((s) => {
        const next = s + 1;
        setMaxStreak((m) => Math.max(m, next));
        return next;
      });
    } else {
      setStreak(0);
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
      setTimeLeft(getTimeLimitForQuestion(activeItems[currentIndex + 1]));
    }
  };

  const handleCompleteSentenceBuilder = (wasCorrect) => {
    const updatedScore = wasCorrect ? score + 1 : score;
    if (wasCorrect) {
      setScore(updatedScore);
      setStreak((s) => {
        const next = s + 1;
        setMaxStreak((m) => Math.max(m, next));
        return next;
      });
    } else {
      setStreak(0);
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
      setTimeLeft(getTimeLimitForQuestion(activeItems[currentIndex + 1]));
    }
  };

  const handleBackToLobby = () => {
    if (!isCompleted && currentIndex > 0) {
      const confirmLeave = window.confirm(
        'Sesi kuis sedang berlangsung. Apakah Anda yakin ingin keluar ke daftar latihan? Hasil sesi ini belum tersimpan.'
      );
      if (!confirmLeave) return;
    }
    navigate('/practice');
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
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Arena Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
        <button
          type="button"
          onClick={handleBackToLobby}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#4F46E5]" />
          <span>Kembali ke Daftar Latihan</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsChallengeMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              isChallengeMode
                ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{isChallengeMode ? `Tantangan (${questionTimeLimit}s)` : 'Mode Santai'}</span>
          </button>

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
      </div>

      {/* Empty Spaced Review Notice */}
      {activeMode === 'spaced-review' && spacedReviewQuestions.length === 0 && (
        <div className="p-8 rounded-3xl bg-white border border-[#E2E8F0] text-center space-y-4 shadow-2xs">
          <div className="w-12 h-12 rounded-2xl bg-[#4F46E5]/10 text-[#4F46E5] flex items-center justify-center mx-auto">
            <RotateCw className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#0F172A]">
              Belum Ada Materi untuk Spaced Review
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md mx-auto mt-1 leading-relaxed">
              Selesaikan minimal 1 materi di Jalur Pemula, Basic English, Grammar, atau 16 Tenses terlebih dahulu agar sistem dapat menjadwalkan ulasan berkala Anda.
            </p>
          </div>
          <div className="pt-2">
            <Button variant="primary" onClick={() => navigate('/practice')}>
              Pilih Mode Latihan Lain
            </Button>
          </div>
        </div>
      )}

      {/* Daily Challenge Already Completed Banner */}
      {activeMode === 'daily-challenge' && todayDailyChallenge && !isCompleted && (
        <div className="p-4 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#065F46]">
          <span className="inline-flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
            <span>
              Daily Challenge hari ini ({todayDailyChallenge.dateKey}) sudah <strong>Completed</strong> ({todayDailyChallenge.score}/{todayDailyChallenge.total}). Anda boleh berlatih kembali tanpa reward ganda.
            </span>
          </span>
          <Badge tone="emerald" mono size="xs">
            Completed Today
          </Badge>
        </div>
      )}

      {/* Active Quiz Arena Container */}
      {totalQuestions > 0 && (
        <div className="space-y-4">
          {!isCompleted ? (
            <>
              {/* Arena Smooth Progress Bar */}
              <div>
                <ProgressBar
                  label={`${MODE_LABELS[activeMode]} · Soal ${currentIndex + 1} dari ${totalQuestions}`}
                  value={progressValue}
                  tone="indigo"
                />
              </div>

              {/* Central Focused Arena Question */}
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
                  streakCount={streak}
                  timeLeft={isChallengeMode ? timeLeft : null}
                  timeTotal={questionTimeLimit}
                  isChallengeMode={isChallengeMode}
                  onToggleMode={() => setIsChallengeMode((prev) => !prev)}
                  questionNumber={currentIndex + 1}
                  totalQuestions={totalQuestions}
                />
              )}
            </>
          ) : (
            <div className="space-y-4">
              {lastAwardedXp !== null && (
                <div className="p-3.5 rounded-2xl bg-[#4F46E5]/10 border border-[#4F46E5]/25 text-center text-xs font-semibold text-[#4F46E5]">
                  {lastAwardedXp > 0
                    ? `🎉 Sesi selesai! Anda memperoleh +${lastAwardedXp} XP (tersimpan otomatis).`
                    : 'Progres tersimpan! (Plafon XP telah tercapai atau sesi ini sudah diselesaikan hari ini).'}
                </div>
              )}
              <QuizSummaryCard
                modeTitle={MODE_LABELS[activeMode]}
                score={score}
                total={totalQuestions}
                reviewItems={reviewItems}
                placementResult={placementResult}
                onRestart={resetSession}
                maxStreak={maxStreak}
                awardedXp={lastAwardedXp}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
