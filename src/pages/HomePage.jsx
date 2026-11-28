import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  PenTool,
  Sparkles,
  CheckCircle2,
  Flame,
  Award,
  BookOpen,
  ArrowRight,
  Database,
} from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import ProgressBar from '../components/common/ProgressBar';
import SectionHeader from '../components/layout/SectionHeader';
import DailyHighlightCard from '../components/cards/DailyHighlightCard';
import CategoryCard from '../components/cards/CategoryCard';
import {
  LEARNING_OVERVIEW_TIERS,
  POPULAR_CATEGORIES,
} from '../data/mockStageOneData';
import { DAILY_HIGHLIGHTS, DAILY_CHALLENGE_SET } from '../data/dailyChallenges';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningProgress } from '../hooks/useLearningProgress';

const UPDATED_POPULAR_CATEGORIES = POPULAR_CATEGORIES.map((cat) => {
  if (cat.id === 'grammar') return { ...cat, countLabel: '59 Unit (Basic + Core)' };
  if (cat.id === 'vocabulary') return { ...cat, countLabel: '306 Kata · 18 Topik' };
  if (cat.id === 'conversation') return { ...cat, countLabel: '20 Skenario Nyata' };
  return cat;
});

export default function HomePage() {
  const { speak, speakingText } = useSpeechSynthesis();
  const {
    state,
    effectiveStreak,
    userLevel,
    completedLessonsCount,
    totalLessonsAvailable,
    masteredVocabCount,
    domainBreakdown,
    todayDailyChallenge,
    guidedTrack,
    spacedReview,
  } = useLearningProgress();

  const isBrandNewUser = guidedTrack.completedStepsCount === 0 && completedLessonsCount === 0;
  const nextStep = guidedTrack.nextGuidedStep;

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 1. DUAL-MODE HERO SECTION (Clean & Focused) */}
      <section className="relative bg-white border border-[#E2E8F0] rounded-3xl p-7 sm:p-12 shadow-2xs overflow-hidden">
        <div className="max-w-3xl relative z-10">
          {/* Max 2 metadata badges on top */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge tone="indigo" size="xs">
              <Sparkles className="w-3 h-3" />
              Kurikulum Terstruktur A1 — C2
            </Badge>
            <Badge tone="slate" mono size="xs">
              Dual-Mode Learning
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold text-[#0F172A] tracking-tight leading-[1.14]">
            Master English{' '}
            <span className="font-serif italic font-normal text-[#4F46E5] text-[1.06em]">
              Naturally,
            </span>{' '}
            One Day at a Time.
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
            Platform pembelajaran bahasa Inggris terstruktur dari nol hingga mahir:
            59 unit Basic English & Grammar, 16 Tenses lengkap dengan linimasa visual,
            306 kosakata CEFR bersuara, dan 20 dialog dunia nyata.
          </p>

          {/* Primary & Secondary Dual-Mode CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              to={nextStep ? `/learning-path/step/${nextStep.stepCode}` : '/learning-path'}
              variant="primary"
              size="lg"
              icon={Compass}
              iconPosition="left"
            >
              {isBrandNewUser
                ? 'Mulai Belajar dari Nol (Langkah 1.1)'
                : `Lanjutkan Belajar: Langkah ${nextStep ? nextStep.stepCode : '1.1'}`}
            </Button>

            <Button
              to="/learning-path"
              variant="secondary"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
            >
              Lihat Jalur Belajar
            </Button>

            <Link
              to="/practice/placement-test"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#4F46E5] hover:bg-[#4F46E5]/8 transition-colors ml-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cek Level (Placement Test)</span>
            </Link>

            {spacedReview.isDue && (
              <Link
                to="/practice/spaced-review"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold hover:bg-amber-100 transition-colors"
              >
                <Flame className="w-3.5 h-3.5 text-amber-600" />
                <span>Spaced Review Siap (+10 XP)</span>
              </Link>
            )}
          </div>

          {/* Academic Metric Footnote */}
          <div className="mt-8 pt-6 border-t border-[#E2E8F0] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="font-mono font-bold text-[#0F172A] block text-base">
                59 Units
              </span>
              <span className="text-[#64748B]">Basic English & Grammar</span>
            </div>
            <div>
              <span className="font-mono font-bold text-[#0F172A] block text-base">
                16 Tenses
              </span>
              <span className="text-[#64748B]">Linimasa Visual & 80 Soal</span>
            </div>
            <div>
              <span className="font-mono font-bold text-[#0F172A] block text-base">
                306 Words
              </span>
              <span className="text-[#64748B]">18 Kategori & Audio</span>
            </div>
            <div>
              <span className="font-mono font-bold text-[#0F172A] block text-base">
                20 Dialogs
              </span>
              <span className="text-[#64748B]">Skenario Sehari-hari</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DAILY LEARNING & DAILY CHALLENGE */}
      <section aria-labelledby="daily-learning-heading">
        <SectionHeader
          eyebrow="Daily Digest"
          title="Daily Learning"
          editorialWord="Essentials"
          subtitle="Tiga sajian harian beserta Daily Challenge untuk menjaga konsistensi belajar Anda."
          action={
            <Button
              to="/practice/daily-challenge"
              variant="subtle"
              size="sm"
              icon={Flame}
              iconPosition="left"
            >
              {todayDailyChallenge
                ? `Daily Challenge Selesai (+${todayDailyChallenge.xpEarned} XP)`
                : `Mainkan ${DAILY_CHALLENGE_SET.title}`}
            </Button>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <DailyHighlightCard
            variant="word"
            data={DAILY_HIGHLIGHTS.wordOfTheDay}
            onSpeak={speak}
            speakingText={speakingText}
          />
          <DailyHighlightCard
            variant="idiom"
            data={DAILY_HIGHLIGHTS.idiomOfTheDay}
            onSpeak={speak}
            speakingText={speakingText}
          />
          <DailyHighlightCard
            variant="grammar"
            data={DAILY_HIGHLIGHTS.quickGrammarTip}
            onSpeak={speak}
            speakingText={speakingText}
          />
        </div>
      </section>

      {/* 3. POPULAR CATEGORIES */}
      <section aria-labelledby="popular-categories-heading">
        <SectionHeader
          eyebrow="Independent Learning"
          title="Explore Curriculum"
          editorialWord="By Pillar"
          subtitle="Akses mandiri ke seluruh 5 domain pembelajaran kapan saja tanpa batasan langkah."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {UPDATED_POPULAR_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
}
