import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Volume2,
  Terminal,
  CheckCircle2,
  MinusCircle,
  HelpCircle,
  AlertTriangle,
  GitCompare,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  Clock,
  RotateCw,
  Award,
} from 'lucide-react';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import AudioControlBar from '../components/common/AudioControlBar';
import TenseTimeline from '../components/learning/TenseTimeline';
import QuestionCard from '../components/quiz/QuestionCard';
import QuizSummaryCard from '../components/quiz/QuizSummaryCard';
import ProgressBar from '../components/common/ProgressBar';
import { TENSES_CURRICULUM } from '../data/tenses';
import { getLevelBadgeTone } from '../utils/formatters';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningStorage } from '../context/LearningStorageContext';

export default function TenseDetailPage() {
  const { tenseId } = useParams();
  const navigate = useNavigate();

  const tense = TENSES_CURRICULUM.find((t) => t.id === tenseId) || TENSES_CURRICULUM[0];

  const {
    speak,
    repeat,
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
    toggleBookmarkLesson,
  } = useLearningStorage();

  // Quiz state
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [reviewItems, setReviewItems] = useState([]);
  const [isChallengeMode, setIsChallengeMode] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);

  useEffect(() => {
    setIsQuizMode(false);
    setQuizIndex(0);
    setSelectedOptionId(null);
    setIsSubmitted(false);
    setQuizScore(0);
    setIsQuizCompleted(false);
    setReviewItems([]);
    setStreak(0);
    setMaxStreak(0);
    setTimeLeft(20);
  }, [tenseId]);

  if (!tense) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center space-y-4">
        <h2 className="text-xl font-bold text-[#0F172A]">Tense Tidak Ditemukan</h2>
        <Button to="/tenses" variant="primary" icon={ArrowLeft} iconPosition="left">
          Kembali ke Matriks Tenses
        </Button>
      </div>
    );
  }

  const isMastered = state.masteredLessons.includes(tense.id);
  const isCompleted = state.completedLessons.includes(tense.id);
  const isBookmarked = state.bookmarkedLessons.includes(tense.id);
  const levelTone = getLevelBadgeTone(tense.level);
  const quizList = tense.quiz || [];
  const currentQuizItem = quizList[quizIndex];

  // Challenge Timer
  useEffect(() => {
    if (!isQuizMode || !isChallengeMode || isSubmitted || isQuizCompleted) return;

    setTimeLeft(20);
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
  }, [quizIndex, isQuizMode, isChallengeMode, isSubmitted, isQuizCompleted]);

  const handleTimeExpire = () => {
    if (isSubmitted || !currentQuizItem) return;

    const isCorrect = selectedOptionId === currentQuizItem.correctOptionId;
    const userAnswerLabel =
      currentQuizItem.options?.find((o) => o.id === selectedOptionId)?.text || 'Waktu Habis';
    const correctAnswerLabel =
      currentQuizItem.options?.find((o) => o.id === currentQuizItem.correctOptionId)?.text || '';

    setIsSubmitted(true);
    if (isCorrect) {
      setQuizScore((prev) => prev + 1);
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
        prompt: currentQuizItem.prompt,
        isCorrect,
        userAnswer: userAnswerLabel,
        correctAnswer: correctAnswerLabel,
        explanation: currentQuizItem.explanation || 'Waktu habis.',
      },
    ]);
  };

  const handleSelectOption = (optId) => {
    if (isSubmitted) return;
    setSelectedOptionId(optId);
  };

  const handleSubmitQuizQuestion = () => {
    if (isSubmitted || !selectedOptionId || !currentQuizItem) return;

    const isCorrect = selectedOptionId === currentQuizItem.correctOptionId;
    const userAnswerLabel =
      currentQuizItem.options?.find((o) => o.id === selectedOptionId)?.text || selectedOptionId;
    const correctAnswerLabel =
      currentQuizItem.options?.find((o) => o.id === currentQuizItem.correctOptionId)?.text ||
      currentQuizItem.correctOptionId;

    setIsSubmitted(true);
    if (isCorrect) {
      setQuizScore((prev) => prev + 1);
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
        prompt: currentQuizItem.prompt,
        isCorrect,
        userAnswer: userAnswerLabel,
        correctAnswer: correctAnswerLabel,
        explanation: currentQuizItem.explanation,
      },
    ]);
  };

  const handleNextQuizQuestion = () => {
    if (quizIndex + 1 >= quizList.length) {
      const finalScore = quizScore;
      const totalQ = quizList.length;
      const scorePercent = totalQ > 0 ? Math.round((finalScore / totalQ) * 100) : 0;

      completeLessonWithMastery({
        lessonId: tense.id,
        lessonType: 'tense',
        questionCount: totalQ,
        scorePercent,
      });

      setIsQuizCompleted(true);
    } else {
      setQuizIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsSubmitted(false);
      setTimeLeft(20);
    }
  };

  const formulaRows = [
    {
      key: 'affirmative',
      label: 'Positif (+)',
      formula: tense.formulas?.affirmative,
      example: tense.examples?.affirmative,
      translation: tense.examples?.affirmativeId,
      icon: CheckCircle2,
      toneClass: 'text-[#047857] bg-[#10B981]/10 border-[#10B981]/25',
    },
    {
      key: 'negative',
      label: 'Negatif (–)',
      formula: tense.formulas?.negative,
      example: tense.examples?.negative,
      translation: tense.examples?.negativeId,
      icon: MinusCircle,
      toneClass: 'text-[#BE123C] bg-rose-50 border-rose-200',
    },
    {
      key: 'interrogative',
      label: 'Tanya (?)',
      formula: tense.formulas?.interrogative,
      example: tense.examples?.interrogative,
      translation: tense.examples?.interrogativeId,
      icon: HelpCircle,
      toneClass: 'text-[#4F46E5] bg-[#4F46E5]/10 border-[#4F46E5]/25',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Top Header & Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <Link
          to="/tenses"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#4F46E5]" />
          <span>Kembali ke Matriks Tenses</span>
        </Link>

        <div className="flex items-center gap-2">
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

      {!isQuizMode ? (
        <article className="space-y-7">
          {/* Header Card */}
          <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#0F172A] text-white">
                  {tense.code}
                </span>
                <Badge tone="indigo">{tense.group}</Badge>
                <Badge tone={levelTone} mono size="xs">
                  {tense.level}
                </Badge>
                {isMastered && <Badge tone="emerald" size="xs">Mastered</Badge>}
                {!isMastered && isCompleted && <Badge tone="emerald" size="xs">Completed</Badge>}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleBookmarkLesson(tense.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                      : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                  }`}
                >
                  {isBookmarked ? (
                    <BookmarkCheck className="w-4 h-4 text-[#4F46E5]" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                  <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    completeLessonWithMastery({
                      lessonId: tense.id,
                      lessonType: 'tense',
                      questionCount: 0,
                      scorePercent: 0,
                    });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    isCompleted
                      ? 'bg-[#10B981]/15 text-[#047857] border border-[#10B981]/30'
                      : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <span>{isCompleted ? 'Completed' : 'Tandai Selesai (+15 XP)'}</span>
                </button>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {tense.name}
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {tense.summary}
            </p>

            <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] leading-relaxed">
              <strong>Penjelasan Inti:</strong> {tense.explanation}
            </div>
          </div>

          {/* Interactive Visual Timeline */}
          <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-4">
            <h2 className="text-base font-bold text-[#0F172A]">Linimasa Visual Waktu & Aspek</h2>
            <TenseTimeline
              group={tense.group}
              aspect={tense.aspect}
              name={tense.name}
            />
          </div>

          {/* Formulas Matrix (+ / - / ?) */}
          <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-4">
            <h2 className="text-base font-bold text-[#0F172A]">
              Rumus & Pola Kalimat ({tense.name})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {formulaRows.map((row) => {
                const IconComponent = row.icon;
                return (
                  <div
                    key={row.key}
                    className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-2.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold mb-1">
                        <IconComponent className="w-4 h-4" />
                        <span>{row.label}</span>
                      </div>
                      <code className="block font-mono text-xs font-semibold text-[#4F46E5] bg-white border border-[#E2E8F0] p-2.5 rounded-xl mb-3">
                        {row.formula}
                      </code>
                    </div>

                    <div className="pt-2 border-t border-[#E2E8F0] text-xs space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <strong className="text-[#0F172A]">“{row.example}”</strong>
                        <button
                          type="button"
                          onClick={() => repeat(row.example)}
                          className="p-1 text-[#4F46E5] hover:bg-white rounded cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[#64748B] text-[11px]">{row.translation}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Nominal Pattern if present */}
            {tense.nominalFormula && (
              <div className="p-4 rounded-2xl bg-[#0F172A] text-[#FAF9F5] font-mono text-xs flex items-start gap-2.5">
                <Terminal className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#10B981] font-bold block mb-1">Pola Nominal (Non-Verbal / To Be):</span>
                  <span>{tense.nominalFormula}</span>
                </div>
              </div>
            )}
          </div>

          {/* Time Signals & Common Mistakes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Time Signals */}
            {Array.isArray(tense.timeSignals) && tense.timeSignals.length > 0 && (
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 shadow-2xs space-y-3">
                <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#4F46E5]" />
                  <span>Keterangan Waktu (Time Signals)</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tense.timeSignals.map((ts) => (
                    <span
                      key={ts}
                      className="px-2.5 py-1 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] font-mono text-xs text-[#0F172A]"
                    >
                      {ts}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Common Mistakes */}
            {tense.commonMistake && (
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 shadow-2xs space-y-3">
                <h3 className="text-sm font-bold text-rose-800 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Kesalahan Umum yang Sering Terjadi</span>
                </h3>
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs space-y-1">
                  <p className="text-rose-900 line-through">✕ {tense.commonMistake.wrong}</p>
                  <p className="text-[#047857] font-bold">✓ {tense.commonMistake.right}</p>
                  {tense.commonMistake.explanation && (
                    <p className="text-[#64748B] pt-1 border-t border-rose-100">
                      {tense.commonMistake.explanation}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Similar Tenses Comparison */}
          {tense.comparison && (
            <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-3">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                <GitCompare className="w-4 h-4 text-[#4F46E5]" />
                <span>Perbandingan Tense Mirip: {tense.comparison.targetTense}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {tense.comparison.distinction}
              </p>
            </div>
          )}

          {/* Launch Quiz Section */}
          {quizList.length > 0 && (
            <div className="p-6 rounded-3xl bg-gradient-to-r from-[#4F46E5]/8 via-[#10B981]/8 to-amber-500/8 border border-[#4F46E5]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  Kuis 5 Soal ({tense.name})
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Uji pemahaman rumus, aspek waktu, dan identifikasi kalimat yang tepat ala Quizizz.
                </p>
              </div>

              <Button
                variant="primary"
                size="lg"
                icon={Sparkles}
                iconPosition="left"
                onClick={() => {
                  setIsQuizMode(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Mulai Kuis Tense Ini
              </Button>
            </div>
          )}
        </article>
      ) : (
        /* QUIZ ARENA VIEW (FULL-FOCUS) */
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setIsQuizMode(false)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#4F46E5]" />
              <span>Kembali ke Detail Tense</span>
            </button>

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
              <span>{isChallengeMode ? 'Tantangan (20s)' : 'Mode Santai'}</span>
            </button>
          </div>

          {!isQuizCompleted && currentQuizItem ? (
            <div className="space-y-4">
              <ProgressBar
                label={`${tense.name} · Soal ${quizIndex + 1} dari ${quizList.length}`}
                value={Math.round(((quizIndex + (isSubmitted ? 1 : 0)) / quizList.length) * 100)}
                tone="indigo"
              />

              <QuestionCard
                question={currentQuizItem}
                selectedOptionId={selectedOptionId}
                isSubmitted={isSubmitted}
                onSelectOption={handleSelectOption}
                onSubmit={handleSubmitQuizQuestion}
                onNext={handleNextQuizQuestion}
                isLastQuestion={quizIndex + 1 === quizList.length}
                onSpeak={speak}
                onRepeat={repeat}
                streakCount={streak}
                timeLeft={isChallengeMode ? timeLeft : null}
                timeTotal={20}
                isChallengeMode={isChallengeMode}
                onToggleMode={() => setIsChallengeMode((prev) => !prev)}
                questionNumber={quizIndex + 1}
                totalQuestions={quizList.length}
              />
            </div>
          ) : (
            <QuizSummaryCard
              modeTitle={`Kuis 5 Soal: ${tense.name}`}
              score={quizScore}
              total={quizList.length}
              reviewItems={reviewItems}
              maxStreak={maxStreak}
              awardedXp={quizScore * 3}
              onRestart={() => {
                setQuizIndex(0);
                setSelectedOptionId(null);
                setIsSubmitted(false);
                setQuizScore(0);
                setIsQuizCompleted(false);
                setReviewItems([]);
                setStreak(0);
                setMaxStreak(0);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
