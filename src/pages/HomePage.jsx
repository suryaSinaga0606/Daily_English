import React, { useState, lazy, Suspense } from 'react';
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

const GuidedLessonModal = lazy(() =>
  import('../components/learning/GuidedLessonModal')
);

const UPDATED_POPULAR_CATEGORIES = POPULAR_CATEGORIES.map((cat) => {
  if (cat.id === 'grammar') return { ...cat, countLabel: '59 Units (Basic + Core)' };
  if (cat.id === 'vocabulary') return { ...cat, countLabel: '306 Words · 18 Topics' };
  if (cat.id === 'conversation') return { ...cat, countLabel: '20 Real Scenarios' };
  return cat;
});

export default function HomePage() {
  const [isGuidedOpen, setIsGuidedOpen] = useState(false);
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
    <div className="space-y-16 sm:space-y-20">
      {/* 1. HERO SECTION */}
      <section className="relative bg-white border border-[#E2E8F0] rounded-3xl p-7 sm:p-12 lg:p-14 shadow-2xs overflow-hidden">
        <div className="max-w-3xl relative z-10">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <Badge tone="indigo">
              <Sparkles className="w-3.5 h-3.5" />
              Modern Academic & Sleek Interactive EdTech
            </Badge>
            <Badge tone="slate" mono>
              CEFR A1 — C2 Complete Curriculum
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0F172A] tracking-tight leading-[1.12]">
            Master English{' '}
            <span className="font-serif italic font-normal text-[#4F46E5] text-[1.06em]">
              Naturally,
            </span>{' '}
            One Day at a Time.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
            Platform pembelajaran bahasa Inggris terstruktur dari nol hingga tingkat mahir:
            59 unit Basic English & Grammar, 16 Tenses lengkap dengan linimasa visual,
            306 kosakata CEFR bersuara, dan 20 dialog dunia nyata.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button
              variant="primary"
              size="lg"
              icon={Compass}
              iconPosition="left"
              onClick={() => setIsGuidedOpen(true)}
            >
              {isBrandNewUser
                ? 'Mulai Belajar dari Nol (Langkah 1.1)'
                : `Lanjutkan Belajar: Langkah ${nextStep.stepCode}`}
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

            <Button
              to="/practice?mode=placement-test"
              variant="outline"
              size="lg"
              icon={Sparkles}
              iconPosition="left"
            >
              Cek Level (Placement Test)
            </Button>

            {spacedReview.isDue && (
              <Button
                to="/practice?mode=spaced-review"
                variant="subtle"
                size="lg"
                icon={PenTool}
                iconPosition="left"
              >
                Ulasan Terjadwal (+10 XP)
              </Button>
            )}
          </div>

          {/* Academic Pillar Footnote */}
          <div className="mt-10 pt-6 border-t border-[#E2E8F0] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="font-mono font-bold text-[#0F172A] block text-sm">
                59 Units
              </span>
              <span className="text-[#475569]">Basic English & Grammar</span>
            </div>
            <div>
              <span className="font-mono font-bold text-[#0F172A] block text-sm">
                16 Tenses
              </span>
              <span className="text-[#475569]">Visual Timelines & 80 Soal</span>
            </div>
            <div>
              <span className="font-mono font-bold text-[#0F172A] block text-sm">
                306 Words
              </span>
              <span className="text-[#475569]">18 Categories & Audio</span>
            </div>
            <div>
              <span className="font-mono font-bold text-[#0F172A] block text-sm">
                20 Dialogs
              </span>
              <span className="text-[#475569]">Real-World Scenarios</span>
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
          subtitle="Tiga sajian belajar harian beserta Daily Challenge untuk menjaga konsistensi kosakata, idiom, dan tata bahasa."
          action={
            <Button
              to="/practice?mode=daily-challenge"
              variant="subtle"
              size="sm"
              icon={Flame}
              iconPosition="left"
            >
              {todayDailyChallenge
                ? `Daily Challenge Completed (+${todayDailyChallenge.xpEarned} XP)`
                : `Play ${DAILY_CHALLENGE_SET.title}`}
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
          />
        </div>
      </section>

      {/* 3. LEARNING OVERVIEW (Beginner, Intermediate, Advanced) */}
      <section aria-labelledby="learning-overview-heading">
        <SectionHeader
          eyebrow="CEFR Framework"
          title="Structured Learning"
          editorialWord="Overview"
          subtitle="Progress methodically from foundational sentence mechanics to advanced academic and professional rhetoric."
          action={
            <Button to="/learning-path" variant="outline" size="sm" icon={ArrowRight}>
              View Full Roadmap
            </Button>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {LEARNING_OVERVIEW_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Badge tone={tier.accent}>{tier.level}</Badge>
                  <span className="font-mono text-xs font-bold text-[#0F172A] bg-[#FAF9F5] border border-[#E2E8F0] px-2.5 py-0.5 rounded-md">
                    CEFR {tier.cefr}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#0F172A] mb-1">
                  {tier.title}
                </h3>
                <p className="text-xs font-medium text-[#4F46E5] mb-3">
                  {tier.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-5">
                  {tier.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {tier.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[#0F172A]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#475569]">
                <span className="font-mono">
                  {tier.modulesCount} Modules · {tier.estimatedHours}
                </span>
                <Link
                  to="/learning-path"
                  className="font-semibold text-[#4F46E5] hover:text-[#4338CA] inline-flex items-center gap-1"
                >
                  <span>Inspect Tier</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. POPULAR LEARNING CATEGORIES */}
      <section aria-labelledby="popular-categories-heading">
        <SectionHeader
          eyebrow="Core Curriculum"
          title="Popular Learning"
          editorialWord="Categories"
          subtitle="Jump directly into specialized study modules designed for high-retention learning."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {UPDATED_POPULAR_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* 5. LEARNING PROGRESS PREVIEW */}
      <section
        aria-labelledby="progress-preview-heading"
        className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-9 shadow-2xs"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E2E8F0]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge tone="indigo">
                <Database className="w-3 h-3" />
                LocalStorage Active
              </Badge>
              <span className="text-xs font-mono text-[#475569]">
                Level {userLevel.level}: {userLevel.title}
              </span>
            </div>
            <h2
              id="progress-preview-heading"
              className="text-xl sm:text-2xl font-bold text-[#0F172A]"
            >
              Your Learning Progress{' '}
              <span className="font-serif italic font-normal text-[#4F46E5]">
                Snapshot
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-1">
              Track daily streaks, cumulative XP, and domain mastery across all four core pillars.
            </p>
          </div>

          <Button to="/progress" variant="secondary" size="md" icon={ArrowRight}>
            Open Full Dashboard
          </Button>
        </div>

        {/* Metrics & Domain Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
              <div className="flex items-center gap-2 text-xs text-[#475569] mb-1">
                <Flame className="w-4 h-4 text-[#F59E0B]" />
                <span>Study Streak</span>
              </div>
              <span className="text-2xl font-extrabold text-[#0F172A] font-mono">
                {effectiveStreak.current} Days
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
              <div className="flex items-center gap-2 text-xs text-[#475569] mb-1">
                <Award className="w-4 h-4 text-[#4F46E5]" />
                <span>Total XP</span>
              </div>
              <span className="text-2xl font-extrabold text-[#0F172A] font-mono">
                {state.totalXP} XP
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
              <div className="flex items-center gap-2 text-xs text-[#475569] mb-1">
                <BookOpen className="w-4 h-4 text-[#10B981]" />
                <span>Completed</span>
              </div>
              <span className="text-2xl font-extrabold text-[#0F172A] font-mono">
                {completedLessonsCount} / {totalLessonsAvailable}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
              <div className="flex items-center gap-2 text-xs text-[#475569] mb-1">
                <Sparkles className="w-4 h-4 text-[#F43F5E]" />
                <span>Mastered</span>
              </div>
              <span className="text-2xl font-extrabold text-[#0F172A] font-mono">
                {masteredVocabCount} Words
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {domainBreakdown.map((item) => (
              <ProgressBar
                key={item.id}
                label={item.domain}
                sublabel={`${item.completed} / ${item.total}`}
                value={item.progress}
                tone={item.color}
              />
            ))}
          </div>
        </div>
      </section>

      {isGuidedOpen && (
        <Suspense fallback={null}>
          <GuidedLessonModal
            isOpen={isGuidedOpen}
            onClose={() => setIsGuidedOpen(false)}
            initialStepCode={nextStep?.stepCode || '1.1'}
          />
        </Suspense>
      )}
    </div>
  );
}
