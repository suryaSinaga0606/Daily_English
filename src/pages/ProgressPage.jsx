import React, { useState, useRef } from 'react';
import {
  Flame,
  Zap,
  BookOpen,
  Sparkles,
  Award,
  CheckCircle2,
  Lock,
  History,
  Target,
  Clock,
  Download,
  Upload,
  RotateCcw,
  AlertTriangle,
  Eye,
  Compass,
  Sliders,
} from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import StatMetricCard from '../components/cards/StatMetricCard';
import ProgressBar from '../components/common/ProgressBar';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { useLearningProgress } from '../hooks/useLearningProgress';
import {
  exportProgressJson,
  validateAndImportProgressJson,
} from '../utils/learningStorage';
import { formatNumber } from '../utils/formatters';

const GOAL_OPTIONS = [10, 15, 20, 30, 45, 60];

export default function ProgressPage() {
  const {
    state,
    recoveredFromError,
    todayKey,
    effectiveStreak,
    userLevel,
    totalLessonsAvailable,
    completedLessonsCount,
    masteredVocabCount,
    totalVocabCount,
    dailyGoal,
    weeklyActivity,
    totalStudyMinutes,
    quizStats,
    domainBreakdown,
    achievements,
    setDailyGoal,
    importProgressState,
    resetAllProgress,
  } = useLearningProgress();

  // Modals state
  const [reviewAttempt, setReviewAttempt] = useState(null);
  const [resetStep, setResetStep] = useState(0); // 0 = closed, 1 = confirm 1, 2 = confirm 2
  const [importCandidate, setImportCandidate] = useState(null);
  const [importError, setImportError] = useState(null);
  const [statusBanner, setStatusBanner] = useState(null);
  const fileInputRef = useRef(null);

  const maxMinutes = Math.max(
    ...weeklyActivity.map((d) => d.minutes),
    dailyGoal.targetMinutes,
    20
  );

  const handleExportJson = () => {
    const json = exportProgressJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `daily-english-progress-${todayKey}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusBanner('File progres JSON berhasil diekspor.');
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = validateAndImportProgressJson(String(ev.target?.result || ''));
      if (!result.ok) {
        setImportError(result.error);
        setImportCandidate(null);
      } else {
        setImportError(null);
        setImportCandidate(result.state);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmImport = () => {
    if (!importCandidate) return;
    importProgressState(importCandidate);
    setImportCandidate(null);
    setStatusBanner('Progres berhasil diimpor dan dipulihkan.');
  };

  const handleConfirmReset = () => {
    resetAllProgress();
    setResetStep(0);
    setStatusBanner('Seluruh data progres pengguna telah direset ke kondisi awal.');
  };

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Learning Analytics & Gamification"
        title="Progress"
        editorialAccent="Dashboard"
        badge={`Level ${userLevel.level} · ${userLevel.title}`}
        description="Seluruh statistik, streak harian, XP, riwayat kuis, dan pencapaian di halaman ini dihitung langsung dari aktivitas belajar Anda yang tersimpan di LocalStorage."
        actions={
          <Button to="/practice" variant="primary" size="md">
            Latihan & Tambah XP
          </Button>
        }
      />

      {recoveredFromError && (
        <div className="p-4 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs text-[#92400E] flex items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            Data penyimpanan sebelumnya terdeteksi tidak lengkap/rusak dan telah dipulihkan secara aman ke skema default tanpa membuat aplikasi crash.
          </span>
        </div>
      )}

      {statusBanner && (
        <div className="p-4 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30 text-xs text-[#065F46] flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            {statusBanner}
          </span>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="text-xs font-semibold underline cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* 1. OVERVIEW: LEVEL PROGRESS + DAILY GOAL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 shadow-2xs flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#4F46E5] font-semibold">
                User Level & XP Progression
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-1">
                Level {userLevel.level}: {userLevel.title}
              </h2>
            </div>
            <Badge tone="indigo" mono>
              {formatNumber(state.totalXP)} Total XP
            </Badge>
          </div>

          <ProgressBar
            label={
              userLevel.nextLevel
                ? `Menuju Level ${userLevel.nextLevel.level} (${userLevel.nextLevel.title})`
                : 'Level Tertinggi Tercapai!'
            }
            sublabel={
              userLevel.nextLevel
                ? `${userLevel.xpToNextLevel} XP lagi`
                : 'English Master'
            }
            value={userLevel.progressPercent}
            tone="indigo"
            size="lg"
          />

          <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-[#475569] block">Current Streak</span>
              <strong className="text-sm font-mono text-[#0F172A]">
                {effectiveStreak.current} Hari
              </strong>
            </div>
            <div>
              <span className="text-[#475569] block">Longest Streak</span>
              <strong className="text-sm font-mono text-[#0F172A]">
                {effectiveStreak.longest} Hari
              </strong>
            </div>
            <div>
              <span className="text-[#475569] block">Total Belajar</span>
              <strong className="text-sm font-mono text-[#0F172A]">
                {totalStudyMinutes} Menit
              </strong>
            </div>
          </div>
        </section>

        {/* Daily Learning Goal Card */}
        <section className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 shadow-2xs flex flex-col justify-between space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#047857] font-semibold inline-flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#10B981]" />
                Daily Learning Goal
              </span>
              <h2 className="text-xl font-extrabold text-[#0F172A] mt-1">
                {dailyGoal.actualMinutes} / {dailyGoal.targetMinutes} Menit
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                {dailyGoal.remainingMinutes === 0
                  ? 'Target belajar hari ini tercapai!'
                  : `${dailyGoal.remainingMinutes} menit tersisa hari ini (dihitung saat tab aktif).`}
              </p>
            </div>
            <Badge tone={dailyGoal.percent >= 100 ? 'emerald' : 'slate'} mono>
              {dailyGoal.percent}%
            </Badge>
          </div>

          <ProgressBar
            value={dailyGoal.percent}
            tone="emerald"
            size="lg"
            showPercentage={false}
          />

          <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
            <span className="text-[#475569] inline-flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5" />
              Ubah Target Harian:
            </span>
            <select
              aria-label="Daily learning goal in minutes"
              value={dailyGoal.targetMinutes}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              className="px-2.5 py-1.5 rounded-lg bg-[#FAF9F5] border border-[#E2E8F0] font-mono text-xs text-[#0F172A] focus:outline-none focus:border-[#4F46E5] cursor-pointer"
            >
              {GOAL_OPTIONS.map((m) => (
                <option key={m} value={m}>
                  {m} menit/hari
                </option>
              ))}
            </select>
          </div>
        </section>
      </div>

      {/* 2. CORE LEARNING STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatMetricCard
          label="Lessons Completed"
          value={`${completedLessonsCount} / ${totalLessonsAvailable}`}
          subtext="Basic, Grammar, Tenses & Dialogs"
          icon={BookOpen}
          tone="emerald"
        />
        <StatMetricCard
          label="Vocabulary Mastered"
          value={masteredVocabCount}
          unit={`/ ${totalVocabCount}`}
          subtext={`${state.bookmarkedVocabulary.length} kata di-bookmark`}
          icon={Sparkles}
          tone="rose"
        />
        <StatMetricCard
          label="Quiz Attempts"
          value={quizStats.attempts}
          subtext={`Avg: ${quizStats.averageScore}% · Best: ${quizStats.bestScore}%`}
          icon={Zap}
          tone="indigo"
        />
        <StatMetricCard
          label="Study Streak"
          value={effectiveStreak.current}
          unit="Days"
          subtext={`Terpanjang: ${effectiveStreak.longest} hari`}
          icon={Flame}
          tone="amber"
        />
      </div>

      {/* 3. LEARNING BREAKDOWN & WEEKLY ACTIVITY ANALYTICS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-5">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">
                Learning Breakdown by Pillar
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                Progres nyata di seluruh 5 domain kurikulum Daily English
              </p>
            </div>
            <Badge tone="slate" mono>
              Best Quiz: {quizStats.bestScore}%
            </Badge>
          </div>

          <div className="space-y-4">
            {domainBreakdown.map((item) => (
              <ProgressBar
                key={item.id}
                label={item.domain}
                sublabel={`${item.completed} / ${item.total} selesai`}
                value={item.progress}
                tone={item.color}
                size="md"
              />
            ))}
          </div>
        </section>

        {/* Weekly Activity Calendar (Last 7 Local Days) */}
        <section className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 shadow-2xs flex flex-col justify-between">
          <div className="border-b border-[#E2E8F0] pb-4 mb-6">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Weekly Learning Activity
            </h2>
            <p className="text-xs text-[#475569] mt-0.5">
              Menit belajar aktif 7 hari terakhir (kalender lokal Anda)
            </p>
          </div>

          <div className="grid grid-cols-7 gap-2.5 items-end h-44 pt-4">
            {weeklyActivity.map((dayItem) => {
              const heightPct = Math.max(
                8,
                Math.round((dayItem.minutes / maxMinutes) * 100)
              );
              const isToday = dayItem.dateKey === todayKey;
              return (
                <div
                  key={dayItem.dateKey}
                  title={`${dayItem.dateKey}: ${dayItem.minutes} menit, ${dayItem.activities} aktivitas`}
                  className="flex flex-col items-center justify-end h-full gap-1.5"
                >
                  <span className="text-[10px] font-mono text-[#475569]">
                    {dayItem.minutes}m
                  </span>
                  <div className="w-full max-w-[32px] flex-1 bg-[#FAF9F5] border border-[#E2E8F0] rounded-lg flex items-end overflow-hidden p-0.5">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-md transition-all ${
                        dayItem.active ? 'bg-[#4F46E5]' : 'bg-[#E2E8F0]'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-xs font-medium ${
                      isToday ? 'text-[#4F46E5] font-bold' : 'text-[#0F172A]'
                    }`}
                  >
                    {dayItem.day}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* 4. QUIZ HISTORY & ACHIEVEMENTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quiz History */}
        <section className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 shadow-2xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 mb-5">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-[#4F46E5]" />
              <h2 className="text-lg font-bold text-[#0F172A]">
                Quiz History
              </h2>
            </div>
            <Badge tone="slate" mono>
              {state.quizHistory.length} Percobaan
            </Badge>
          </div>

          {state.quizHistory.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] text-center space-y-3">
              <p className="text-sm font-semibold text-[#0F172A]">
                Belum ada riwayat kuis tercatat
              </p>
              <p className="text-xs text-[#475569]">
                Selesaikan kuis di halaman Practice untuk melihat skor, akurasi, dan pembahasan jawaban Anda di sini.
              </p>
              <Button to="/practice" variant="outline" size="sm">
                Mulai Kuis Pertama
              </Button>
            </div>
          ) : (
            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {state.quizHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A]">
                      {item.category}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-[#475569]">
                      <span>{item.dateKey}</span>
                      <span>•</span>
                      <span>
                        {item.correctAnswers}/{item.totalQuestions} benar
                      </span>
                      {item.timeSpentSeconds > 0 && (
                        <>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.timeSpentSeconds}d
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-xs font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-lg">
                      {item.scorePercentage}%
                    </span>
                    {item.xpEarned > 0 && (
                      <Badge tone="emerald" mono>
                        +{item.xpEarned} XP
                      </Badge>
                    )}
                    {item.reviewItems && item.reviewItems.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setReviewAttempt(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#4F46E5] text-xs font-medium text-[#4F46E5] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Review</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Real Achievement Badges */}
        <section className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 shadow-2xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 mb-5">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#F59E0B]" />
              <h2 className="text-lg font-bold text-[#0F172A]">
                Achievements
              </h2>
            </div>
            <span className="text-xs font-mono text-[#475569]">
              {unlockedCount} / {achievements.length} Unlocked
            </span>
          </div>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
            {achievements.map((badge) => (
              <div
                key={badge.id}
                className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                  badge.unlocked
                    ? 'bg-white border-[#10B981]/35'
                    : 'bg-[#FAF9F5] border-[#E2E8F0] opacity-75'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                    badge.unlocked
                      ? 'bg-[#10B981]/12 border-[#10B981]/30 text-[#10B981]'
                      : 'bg-white border-[#E2E8F0] text-[#94A3B8]'
                  }`}
                >
                  {badge.unlocked ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Lock className="w-4 h-4" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-[#0F172A]">
                      {badge.title}
                    </h3>
                    <Badge tone={badge.unlocked ? 'emerald' : 'slate'} size="xs">
                      {badge.unlocked ? 'Unlocked' : 'Locked'}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 5. PLACEMENT TEST HISTORY & DAILY CHALLENGES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#4F46E5]" />
              <h2 className="text-base font-bold text-[#0F172A]">
                Placement Test History
              </h2>
            </div>
            <Button to="/practice?mode=placement-test" variant="ghost" size="sm">
              Ambil Tes
            </Button>
          </div>

          {state.placementResults.length === 0 ? (
            <p className="text-xs text-[#475569] py-4">
              Belum ada riwayat Placement Test. Hasil tes penempatan hanya merupakan estimasi awal dan bukan sertifikasi CEFR resmi.
            </p>
          ) : (
            <div className="space-y-2.5">
              {state.placementResults.map((pt) => (
                <div
                  key={pt.id}
                  className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] flex items-center justify-between text-xs"
                >
                  <div>
                    <strong className="text-[#0F172A]">Estimasi CEFR {pt.cefr}</strong>
                    <span className="text-[#475569] block">{pt.dateKey}</span>
                  </div>
                  <Badge tone="indigo" mono>
                    {pt.score}/{pt.total} ({pt.percentage}%)
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#F59E0B]" />
              <h2 className="text-base font-bold text-[#0F172A]">
                Daily Challenge History
              </h2>
            </div>
            <Button to="/practice?mode=daily-challenge" variant="ghost" size="sm">
              Buka Tantangan
            </Button>
          </div>

          {state.dailyChallenges.length === 0 ? (
            <p className="text-xs text-[#475569] py-4">
              Belum ada Daily Challenge yang diselesaikan. Selesaikan tantangan hari ini untuk memperoleh +20 XP!
            </p>
          ) : (
            <div className="space-y-2.5">
              {state.dailyChallenges.map((dc) => (
                <div
                  key={dc.id}
                  className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] flex items-center justify-between text-xs"
                >
                  <div>
                    <strong className="text-[#0F172A]">Tanggal {dc.dateKey}</strong>
                    <span className="text-[#475569] block">
                      Skor: {dc.score}/{dc.total} ({dc.percentage}%)
                    </span>
                  </div>
                  <Badge tone="emerald" mono>
                    +{dc.xpEarned} XP
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* 6. SETTINGS, EXPORT/IMPORT JSON & RESET PROGRESS */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-5">
        <div className="border-b border-[#E2E8F0] pb-4">
          <h2 className="text-lg font-bold text-[#0F172A]">
            Data Management & Reset Progress
          </h2>
          <p className="text-xs text-[#475569] mt-0.5">
            Ekspor atau impor cadangan progres belajar Anda dalam format JSON tervalidasi, atau reset progres ke kondisi awal.
          </p>
        </div>

        {importError && (
          <div className="p-3.5 rounded-xl bg-[#F43F5E]/10 border border-[#F43F5E]/25 text-xs text-[#9F1239]">
            {importError}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              icon={Download}
              iconPosition="left"
              onClick={handleExportJson}
            >
              Export Progress JSON
            </Button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />
            <Button
              variant="outline"
              size="sm"
              icon={Upload}
              iconPosition="left"
              onClick={() => fileInputRef.current?.click()}
            >
              Import Progress JSON
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setResetStep(1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F43F5E]/10 border border-[#F43F5E]/25 text-xs font-semibold text-[#BE123C] hover:bg-[#F43F5E]/15 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Progress</span>
          </button>
        </div>
      </section>

      {/* Quiz Review Modal */}
      <Modal
        isOpen={Boolean(reviewAttempt)}
        onClose={() => setReviewAttempt(null)}
        title={`Review: ${reviewAttempt?.category || ''}`}
        subtitle={`Tanggal ${reviewAttempt?.dateKey || ''} · Skor ${reviewAttempt?.scorePercentage || 0}%`}
      >
        <div className="space-y-3">
          {(reviewAttempt?.reviewItems || []).map((rev, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
                rev.isCorrect
                  ? 'bg-[#10B981]/5 border-[#10B981]/25'
                  : 'bg-[#F43F5E]/5 border-[#F43F5E]/25'
              }`}
            >
              <p className="font-semibold text-sm text-[#0F172A]">
                {idx + 1}. {rev.prompt}
              </p>
              <p className="text-[#475569]">
                <strong>Jawaban Anda:</strong> {rev.userAnswer}
                {!rev.isCorrect && (
                  <span className="ml-2 text-[#047857]">
                    · <strong>Kunci:</strong> {rev.correctAnswer}
                  </span>
                )}
              </p>
              <p className="text-[#475569]">{rev.explanation}</p>
            </div>
          ))}
        </div>
      </Modal>

      {/* Import Confirmation Modal */}
      <Modal
        isOpen={Boolean(importCandidate)}
        onClose={() => setImportCandidate(null)}
        title="Konfirmasi Impor Progres"
        subtitle="File JSON tervalidasi. Apakah Anda yakin ingin menimpa data progres saat ini?"
        maxWidth="max-w-lg"
      >
        {importCandidate && (
          <div className="space-y-4 text-xs sm:text-sm text-[#475569]">
            <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-1 font-mono text-xs text-[#0F172A]">
              <p>Total XP: {importCandidate.totalXP}</p>
              <p>Completed Lessons: {importCandidate.completedLessons.length}</p>
              <p>Mastered Vocabulary: {importCandidate.masteredVocabulary.length}</p>
              <p>Quiz History: {importCandidate.quizHistory.length} percobaan</p>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" size="sm" onClick={() => setImportCandidate(null)}>
                Batal
              </Button>
              <Button variant="primary" size="sm" onClick={handleConfirmImport}>
                Ya, Timpa & Pulihkan Data
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* 2-Step Reset Confirmation Modal */}
      <Modal
        isOpen={resetStep > 0}
        onClose={() => setResetStep(0)}
        title={resetStep === 1 ? 'Reset Seluruh Progres Belajar?' : 'Konfirmasi Terakhir Reset Progres'}
        subtitle="Tindakan ini hanya menghapus data progres pengguna Daily English (materi kurikulum tetap utuh)."
        maxWidth="max-w-lg"
      >
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#F43F5E]/8 border border-[#F43F5E]/25 flex items-start gap-3 text-xs text-[#9F1239]">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">Data yang akan dihapus permanen:</p>
              <ul className="list-disc pl-4 space-y-0.5">
                <li>{completedLessonsCount} materi selesai & status modul Learning Path</li>
                <li>{masteredVocabCount} kosakata dikuasai & {state.bookmarkedVocabulary.length + state.bookmarkedLessons.length} bookmark</li>
                <li>{formatNumber(state.totalXP)} Total XP, Study Streak, & riwayat kuis</li>
              </ul>
            </div>
          </div>

          {resetStep === 1 ? (
            <div className="flex justify-end gap-3">
              <Button variant="outline" size="sm" onClick={() => setResetStep(0)}>
                Batal
              </Button>
              <button
                type="button"
                onClick={() => setResetStep(2)}
                className="px-4 py-2 rounded-xl bg-[#BE123C] text-white text-xs font-semibold hover:bg-[#9F1239] cursor-pointer"
              >
                Lanjutkan ke Konfirmasi Akhir
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#0F172A]">
                Apakah Anda benar-benar yakin ingin mengatur ulang seluruh progres Daily English ke 0?
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="outline" size="sm" onClick={() => setResetStep(0)}>
                  Batalkan
                </Button>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="px-4 py-2 rounded-xl bg-[#BE123C] text-white text-xs font-semibold hover:bg-[#9F1239] cursor-pointer"
                >
                  Ya, Hapus Progres Saya Sekarang
                </button>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
