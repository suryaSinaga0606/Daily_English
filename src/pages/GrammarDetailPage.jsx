import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Terminal,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Volume2,
  Bookmark,
  BookmarkCheck,
  PlayCircle,
  Sparkles,
  RotateCw,
  Clock,
  Flame,
  Award,
} from 'lucide-react';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import AudioControlBar from '../components/common/AudioControlBar';
import QuestionCard from '../components/quiz/QuestionCard';
import QuizSummaryCard from '../components/quiz/QuizSummaryCard';
import { BASIC_ENGLISH_TOPICS } from '../data/basicEnglish';
import { GRAMMAR_CURRICULUM } from '../data/grammar';
import { getLevelBadgeTone } from '../utils/formatters';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningStorage } from '../context/LearningStorageContext';

const ALL_TOPICS = [...BASIC_ENGLISH_TOPICS, ...GRAMMAR_CURRICULUM];

export default function GrammarDetailPage() {
  const { topicId } = useParams();
  const navigate = useNavigate();

  const topic = ALL_TOPICS.find((t) => t.id === topicId) || ALL_TOPICS[0];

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
    markLessonInProgress,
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
  }, [topicId]);

  if (!topic) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center space-y-4">
        <h2 className="text-xl font-bold text-[#0F172A]">Topik Tidak Ditemukan</h2>
        <Button to="/grammar" variant="primary" icon={ArrowLeft} iconPosition="left">
          Kembali ke Daftar Grammar
        </Button>
      </div>
    );
  }

  const isMastered = state.masteredLessons.includes(topic.id);
  const isCompleted = state.completedLessons.includes(topic.id);
  const isInProgress = state.inProgressLessons.includes(topic.id);
  const isBookmarked = state.bookmarkedLessons.includes(topic.id);
  const lessonType = topic.category === 'Basic English' ? 'basic' : 'grammar';
  const xpReward = lessonType === 'basic' ? 10 : 15;
  const levelTone = getLevelBadgeTone(topic.level);
  const quizList = topic.quiz || [];
  const mistakesList = topic.commonMistakes || (topic.commonMistake ? [topic.commonMistake] : []);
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
        explanation: currentQuizItem.explanation || 'Waktu menjawab habis.',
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
        lessonId: topic.id,
        lessonType,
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

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Top Header & Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <Link
          to="/grammar"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#4F46E5]" />
          <span>Kembali ke Daftar Grammar</span>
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

      {/* Main Material Detail Container */}
      {!isQuizMode ? (
        <article className="space-y-7">
          {/* Title & Metadata Header */}
          <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Badge tone="indigo">{topic.category}</Badge>
                <Badge tone={levelTone} mono size="xs">
                  CEFR {topic.cefr}
                </Badge>
                {isMastered && <Badge tone="emerald" size="xs">Mastered</Badge>}
                {!isMastered && isCompleted && <Badge tone="emerald" size="xs">Completed</Badge>}
                {!isCompleted && isInProgress && <Badge tone="amber" size="xs">In Progress</Badge>}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleBookmarkLesson(topic.id)}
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
                      lessonId: topic.id,
                      lessonType,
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
                  <span>{isCompleted ? 'Completed' : `Tandai Selesai (+${xpReward} XP)`}</span>
                </button>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {topic.title}
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {topic.explanation || topic.summary}
            </p>

            {/* Formula Blueprint */}
            {topic.formula && (
              <div className="p-4 rounded-2xl bg-[#0F172A] text-[#FAF9F5] font-mono text-xs flex items-start gap-2.5 shadow-2xs">
                <Terminal className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{topic.formula}</span>
              </div>
            )}
          </div>

          {/* Sentence Examples */}
          {Array.isArray(topic.examples) && topic.examples.length > 0 && (
            <section className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-4">
              <h2 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#4F46E5]" />
                <span>Contoh Kalimat & Pelafalan</span>
              </h2>

              <div className="space-y-3">
                {topic.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] text-xs sm:text-sm space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-[#0F172A] text-sm">“{ex.en}”</strong>
                      <button
                        type="button"
                        onClick={() => repeat(ex.en)}
                        aria-label="Putar ulang audio contoh"
                        className="p-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[#4F46E5] hover:border-[#4F46E5] cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[#64748B] text-xs">{ex.id}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Common Mistakes */}
          {mistakesList.length > 0 && (
            <section className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-3">
              <h2 className="text-sm font-bold text-[#BE123C] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                <span>Kesalahan Umum yang Sering Terjadi</span>
              </h2>

              <div className="space-y-2.5">
                {mistakesList.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-rose-50/50 border border-rose-200 text-xs sm:text-sm space-y-1"
                  >
                    <p className="text-rose-900 font-medium">
                      ✕ <span className="line-through">{m.wrong}</span>
                    </p>
                    <p className="text-[#047857] font-bold">
                      ✓ {m.right}
                    </p>
                    {m.explanation && (
                      <p className="text-[#64748B] text-xs pt-1 border-t border-rose-100">
                        {m.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Bottom Action: Launch Quiz */}
          {quizList.length > 0 && (
            <div className="p-6 rounded-3xl bg-gradient-to-r from-[#4F46E5]/8 via-[#10B981]/8 to-amber-500/8 border border-[#4F46E5]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  Uji Pemahaman Materi ({quizList.length} Soal)
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Kerjakan kuis interaktif ala Quizizz untuk meraih status Mastered (Skor ≥ 80%).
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
                Mulai Kuis Unit Ini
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
              <span>Kembali ke Materi Unit</span>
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
                label={`${topic.title} · Soal ${quizIndex + 1} dari ${quizList.length}`}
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
              modeTitle={`Kuis Pemahaman: ${topic.title}`}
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
