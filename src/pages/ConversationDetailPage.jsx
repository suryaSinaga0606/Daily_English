import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Volume2,
  Square,
  Languages,
  CheckCircle2,
  XCircle,
  Bookmark,
  BookmarkCheck,
  Target,
  Sparkles,
  Users,
  MapPin,
  Clock,
  RotateCw,
  Award,
} from 'lucide-react';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import AudioControlBar from '../components/common/AudioControlBar';
import QuestionCard from '../components/quiz/QuestionCard';
import QuizSummaryCard from '../components/quiz/QuizSummaryCard';
import ProgressBar from '../components/common/ProgressBar';
import { CONVERSATIONS_BANK } from '../data/conversations';
import { getLevelBadgeTone } from '../utils/formatters';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningStorage } from '../context/LearningStorageContext';

export default function ConversationDetailPage() {
  const { conversationId } = useParams();
  const navigate = useNavigate();

  const scenario =
    CONVERSATIONS_BANK.find((sc) => sc.id === conversationId) ||
    CONVERSATIONS_BANK[0];

  const speech = useSpeechSynthesis();
  const {
    speak,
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
  } = speech;

  const {
    state,
    completeLessonWithMastery,
    toggleBookmarkLesson,
  } = useLearningStorage();

  const [showTranslation, setShowTranslation] = useState(true);

  // Quiz state
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [reviewItems, setReviewItems] = useState([]);
  const [isChallengeMode, setIsChallengeMode] = useState(false);
  const [timeLeft, setTimeLeft] = useState(35); // 35s for dialogue comprehension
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
    setTimeLeft(35);
    stop();
  }, [conversationId]);

  if (!scenario) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center space-y-4">
        <h2 className="text-xl font-bold text-[#0F172A]">Percakapan Tidak Ditemukan</h2>
        <Button to="/conversation" variant="primary" icon={ArrowLeft} iconPosition="left">
          Kembali ke Daftar Percakapan
        </Button>
      </div>
    );
  }

  const isCompleted = state.completedLessons.includes(scenario.id);
  const isMastered = state.masteredLessons.includes(scenario.id);
  const isBookmarked = state.bookmarkedLessons.includes(scenario.id);
  const levelTone = getLevelBadgeTone(scenario.level);
  const sequenceKey = `seq-${scenario.id}`;
  const isPlayingAll = speakingText === sequenceKey;
  const quizList = scenario.comprehensionQuiz || [];
  const currentQuizItem = quizList[quizIndex];

  // Auto-scroll active line into view smoothly
  useEffect(() => {
    if (isPlayingAll && activeLineIndex !== null && activeLineIndex !== undefined) {
      const lineEl = document.getElementById(`dialogue-line-${activeLineIndex}`);
      if (lineEl) {
        lineEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }, [isPlayingAll, activeLineIndex]);

  // Challenge Timer
  useEffect(() => {
    if (!isQuizMode || !isChallengeMode || isSubmitted || isQuizCompleted) return;

    setTimeLeft(35);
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
        lessonId: scenario.id,
        lessonType: 'conversation',
        questionCount: totalQ,
        scorePercent,
      });

      setIsQuizCompleted(true);
    } else {
      setQuizIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsSubmitted(false);
      setTimeLeft(35);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Top Header & Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <Link
          to="/conversation"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#4F46E5]" />
          <span>Kembali ke Daftar Percakapan</span>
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
          {/* Main Info Card */}
          <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Badge tone="indigo">{scenario.situation}</Badge>
                <Badge tone={levelTone} mono size="xs">
                  CEFR {scenario.cefr || scenario.level}
                </Badge>
                {isMastered && <Badge tone="emerald" size="xs">Mastered</Badge>}
                {!isMastered && isCompleted && <Badge tone="emerald" size="xs">Completed</Badge>}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleBookmarkLesson(scenario.id)}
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
                      lessonId: scenario.id,
                      lessonType: 'conversation',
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
              {scenario.title}
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {scenario.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#065F46] bg-[#10B981]/10 p-3.5 rounded-2xl border border-[#10B981]/25">
              <Target className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>
                <strong>Tujuan Komunikasi:</strong> {scenario.communicationGoal}
              </span>
            </div>
          </div>

          {/* Sticky Dialogue Audio Control Toolbar */}
          <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md p-4 rounded-3xl border border-[#E2E8F0] shadow-2xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#4F46E5]" />
              <div className="flex items-center gap-1.5 text-xs">
                {scenario.speakers.map((sp) => (
                  <span
                    key={sp.id}
                    className="px-2.5 py-0.5 rounded-full bg-[#FAF9F5] border border-[#E2E8F0] text-[11px]"
                  >
                    <strong>{sp.name}</strong> ({sp.role})
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowTranslation((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  showTranslation
                    ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/25'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{showTranslation ? 'Sembunyikan Terjemahan' : 'Tampilkan Terjemahan'}</span>
              </button>

              <Button
                variant={isPlayingAll ? 'secondary' : 'primary'}
                size="sm"
                icon={isPlayingAll ? Square : Volume2}
                iconPosition="left"
                onClick={() => {
                  if (isPlayingAll) {
                    stop();
                  } else {
                    speakSequence(
                      scenario.dialogue.map((d) => d.en),
                      sequenceKey
                    );
                  }
                }}
              >
                {isPlayingAll ? 'Stop Dialog' : 'Putar Semua Dialog'}
              </Button>
            </div>
          </div>

          {/* Dialogue Transcript */}
          <section className="space-y-3.5">
            {scenario.dialogue.map((line, index) => {
              const isFirstSpeaker = line.speaker === scenario.speakers[0]?.name;
              const isSpeakingLine =
                speakingText === line.en || (isPlayingAll && activeLineIndex === index);

              return (
                <div
                  key={index}
                  id={`dialogue-line-${index}`}
                  className={`p-5 rounded-3xl border transition-all ${
                    isSpeakingLine
                      ? 'bg-[#4F46E5]/10 border-[#4F46E5] ring-2 ring-[#4F46E5]/20 shadow-xs'
                      : isFirstSpeaker
                      ? 'bg-white border-[#E2E8F0] mr-0 sm:mr-10'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] ml-0 sm:ml-10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-7 h-7 rounded-xl text-[10px] font-mono font-bold flex items-center justify-center text-white ${
                          isFirstSpeaker ? 'bg-[#0F172A]' : 'bg-[#4F46E5]'
                        }`}
                      >
                        {line.speaker.slice(0, 2).toUpperCase()}
                      </span>
                      <strong className="text-xs sm:text-sm text-[#0F172A]">
                        {line.speaker}
                      </strong>
                      {isSpeakingLine && (
                        <span className="text-[10px] font-mono font-semibold text-[#4F46E5] bg-white px-2 py-0.5 rounded-full border border-[#4F46E5]/20 animate-pulse">
                          Sedang membaca...
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => speak(line.en)}
                      aria-label={`Dengarkan ${line.speaker}`}
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        isSpeakingLine
                          ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                          : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-sm sm:text-base text-[#0F172A] font-medium leading-relaxed">
                    {line.en}
                  </p>

                  {showTranslation && (
                    <p className="text-xs sm:text-sm text-[#64748B] mt-2 pt-2 border-t border-[#E2E8F0]/70">
                      {line.id}
                    </p>
                  )}
                </div>
              );
            })}
          </section>

          {/* Useful Expressions & Cultural Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {scenario.keyVocabulary && scenario.keyVocabulary.length > 0 && (
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 shadow-2xs space-y-3">
                <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#4F46E5]" />
                  <span>Kosakata Kunci Skenario</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {scenario.keyVocabulary.map((word) => (
                    <span
                      key={word}
                      className="px-3 py-1 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] font-mono text-xs text-[#4F46E5] font-semibold"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {scenario.culturalNote && (
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 shadow-2xs space-y-2">
                <h3 className="text-sm font-bold text-[#0F172A]">Catatan Budaya & Nuansa:</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {scenario.culturalNote}
                </p>
              </div>
            )}
          </div>

          {/* Bottom Action: Launch Dialogue Quiz */}
          {quizList.length > 0 && (
            <div className="p-6 rounded-3xl bg-gradient-to-r from-[#4F46E5]/8 via-[#10B981]/8 to-amber-500/8 border border-[#4F46E5]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  Kuis Pemahaman Dialog ({quizList.length} Soal)
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Uji pemahaman alur percakapan, implikasi, dan respons yang tepat ala Quizizz.
                </p>
              </div>

              <Button
                variant="primary"
                size="lg"
                icon={Sparkles}
                iconPosition="left"
                onClick={() => {
                  stop();
                  setIsQuizMode(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Mulai Kuis Pemahaman Dialog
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
              <span>Kembali ke Naskah Dialog</span>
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
              <span>{isChallengeMode ? 'Tantangan (35s)' : 'Mode Santai'}</span>
            </button>
          </div>

          {!isQuizCompleted && currentQuizItem ? (
            <div className="space-y-4">
              <ProgressBar
                label={`${scenario.title} · Soal ${quizIndex + 1} dari ${quizList.length}`}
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
                streakCount={streak}
                timeLeft={isChallengeMode ? timeLeft : null}
                timeTotal={35}
                isChallengeMode={isChallengeMode}
                onToggleMode={() => setIsChallengeMode((prev) => !prev)}
                questionNumber={quizIndex + 1}
                totalQuestions={quizList.length}
              />
            </div>
          ) : (
            <QuizSummaryCard
              modeTitle={`Kuis Pemahaman: ${scenario.title}`}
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
