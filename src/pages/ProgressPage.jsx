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
  ChevronDown,
  ChevronUp,
  ArrowLeft,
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

  // Modals & Accordions state
  const [reviewAttempt, setReviewAttempt] = useState(null);
  const [resetStep, setResetStep] = useState(0); // 0 = closed, 1 = confirm 1, 2 = confirm 2
  const [importCandidate, setImportCandidate] = useState(null);
  const [importError, setImportError] = useState(null);
  const [statusBanner, setStatusBanner] = useState(null);
  const [showDataManagement, setShowDataManagement] = useState(false);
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

  if (reviewAttempt) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => {
            setReviewAttempt(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-white text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1] transition-all cursor-pointer shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>← Kembali ke Ringkasan Progres</span>
        </button>

        <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge tone="indigo">Pembahasan Kuis</Badge>
                <Badge tone="slate" mono>{reviewAttempt.dateKey}</Badge>
              </div>
              <h1 className="text-2xl font-bold text-[#0F172A]">
                {reviewAttempt.category || 'Review Hasil Kuis'}
              </h1>
              <p className="text-xs text-[#64748B] mt-1">
                Total {reviewAttempt.reviewItems?.length || 0} soal · Skor Akhir: {reviewAttempt.scorePercentage}%
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-5 py-3 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] text-center">
                <span className="block text-[11px] font-semibold uppercase text-[#64748B]">Akurasi</span>
                <span className="text-2xl font-extrabold text-[#0F172A] font-mono">
                  {reviewAttempt.scorePercentage}%
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {(reviewAttempt.reviewItems || []).map((rev, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border text-sm space-y-3 ${
                  rev.isCorrect
                    ? 'bg-[#10B981]/5 border-[#10B981]/25'
                    : 'bg-rose-50/50 border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-bold text-[#0F172A]">
                    {idx + 1}. {rev.prompt}
                  </p>
                  <Badge tone={rev.isCorrect ? 'emerald' : 'rose'} size="xs">
                    {rev.isCorrect ? 'Benar' : 'Salah'}
                  </Badge>
                </div>

                <div className="text-xs text-[#475569] space-y-1">
                  <p>
                    <strong className="text-[#0F172A]">Jawaban Anda:</strong>{' '}
                    <span className={rev.isCorrect ? 'text-[#047857] font-semibold' : 'text-rose-600 font-semibold'}>
                      {rev.userAnswer}
                    </span>
                  </p>
                  {!rev.isCorrect && (
                    <p>
                      <strong className="text-[#0F172A]">Kunci Jawaban:</strong>{' '}
                      <span className="text-[#047857] font-semibold">{rev.correctAnswer}</span>
                    </p>
                  )}
                </div>

                {rev.explanation && (
                  <div className="text-xs text-[#475569] pt-2.5 border-t border-[#E2E8F0] leading-relaxed">
                    <span className="font-semibold text-[#0F172A] block mb-0.5">Penjelasan:</span>
                    {rev.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
            <Button
              variant="primary"
              size="sm"
              icon={ArrowLeft}
              iconPosition="left"
              onClick={() => {
                setReviewAttempt(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Kembali ke Ringkasan Progres
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Learning Analytics"
        title="Progress"
        editorialAccent="Dashboard"
        badge={`Level ${userLevel.level} · ${userLevel.title}`}
        description="Ringkasan performa belajar, streak harian, penguasaan 5 domain, dan riwayat kuis yang tersimpan otomatis di LocalStorage."
        actions={
          <Button to="/practice" variant="primary" size="md">
            Latihan & Tambah XP
          </Button>
        }
      />

      {recoveredFromError && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-900 flex items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
          <span>
            Data penyimpanan sebelumnya terdeteksi tidak lengkap dan telah dipulihkan ke skema aman.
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

      {/* =================================================================== */}
      {/* SECTION 1: TOP 4 MAIN STATS CARDS */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Level & XP */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-2xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
              Level & XP
            </span>
            <span className="w-8 h-8 rounded-xl bg-[#4F46E5]/10 text-[#4F46E5] flex items-center justify-center font-bold text-xs">
              L{userLevel.level}
            </span>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-[#0F172A] font-mono block">
              {formatNumber(state.totalXP)} <span className="text-xs font-normal text-[#64748B]">XP</span>
            </span>
            <span className="text-xs text-[#4F46E5] font-semibold">
              {userLevel.title}
            </span>
          </div>
          <ProgressBar
            value={userLevel.progressPercent}
            tone="indigo"
            size="xs"
            showPercentage={false}
          />
        </div>

        {/* Card 2: Study Streak */}
        <StatMetricCard
          label="Study Streak"
          value={effectiveStreak.current}
          unit="Hari"
          subtext={`Rekor terpanjang: ${effectiveStreak.longest} hari`}
          icon={Flame}
          tone="amber"
        />

        {/* Card 3: Lessons Completed */}
        <StatMetricCard
          label="Materi Selesai"
          value={`${completedLessonsCount} / ${totalLessonsAvailable}`}
          subtext={`${masteredVocabCount} kosakata dikuasai`}
          icon={BookOpen}
          tone="emerald"
        />

        {/* Card 4: Quiz Score */}
        <StatMetricCard
          label="Rata-rata Skor Kuis"
          value={`${quizStats.averageScore}%`}
          subtext={`Dari ${quizStats.attempts} sesi · Terbaik: ${quizStats.bestScore}%`}
          icon={Zap}
          tone="indigo"
        />
      </div>

      {/* =================================================================== */}
      {/* SECTION 2: 7-DAY ACTIVITY & 5-DOMAIN MASTERY */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 5 Domain Mastery */}
        <section className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-7 shadow-2xs space-y-5">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                Penguasaan 5 Domain Belajar
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Pondasi lengkap kurikulum Daily English
              </p>
            </div>
            <Badge tone="slate" mono size="xs">
              5 Pilar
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

        {/* Right: 7-Day Weekly Chart + Daily Goal */}
        <section className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-7 shadow-2xs flex flex-col justify-between space-y-5">
          <div className="border-b border-[#E2E8F0] pb-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                Aktivitas 7 Hari Terakhir
              </h2>
              <Badge tone="emerald" size="xs" mono>
                {totalStudyMinutes}m Total
              </Badge>
            </div>
            <p className="text-xs text-[#64748B] mt-0.5">
              Target: {dailyGoal.actualMinutes}/{dailyGoal.targetMinutes} menit hari ini
            </p>
          </div>

          {/* Bar Chart */}
          <div className="grid grid-cols-7 gap-2.5 items-end h-36 pt-2">
            {weeklyActivity.map((dayItem) => {
              const heightPct = Math.max(
                8,
                Math.round((dayItem.minutes / maxMinutes) * 100)
              );
              const isToday = dayItem.dateKey === todayKey;
              return (
                <div
                  key={dayItem.dateKey}
                  title={`${dayItem.dateKey}: ${dayItem.minutes} menit`}
                  className="flex flex-col items-center justify-end h-full gap-1.5"
                >
                  <span className="text-[10px] font-mono text-[#64748B]">
                    {dayItem.minutes}m
                  </span>
                  <div className="w-full max-w-[28px] flex-1 bg-[#FAF9F5] border border-[#E2E8F0] rounded-lg flex items-end overflow-hidden p-0.5">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-md transition-all ${dayItem.active ? 'bg-[#4F46E5]' : 'bg-[#E2E8F0]'
                        }`}
                    />
                  </div>
                  <span
                    className={`text-xs font-semibold ${isToday ? 'text-[#4F46E5]' : 'text-[#0F172A]'
                      }`}
                  >
                    {dayItem.day}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Target Changer */}
          <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
            <span className="text-[#64748B] inline-flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5" />
              Target Harian:
            </span>
            <select
              aria-label="Daily learning goal in minutes"
              value={dailyGoal.targetMinutes}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              className="px-2.5 py-1 rounded-lg bg-[#FAF9F5] border border-[#E2E8F0] font-mono text-xs text-[#0F172A] cursor-pointer"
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

      {/* =================================================================== */}
      {/* SECTION 3: QUIZ HISTORY & DATA MANAGEMENT */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quiz History */}
        <section className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-7 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-[#4F46E5]" />
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                Riwayat Kuis
              </h2>
            </div>
            <Badge tone="slate" mono size="xs">
              {state.quizHistory.length} Sesi
            </Badge>
          </div>

          {state.quizHistory.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] text-center space-y-2">
              <p className="text-sm font-semibold text-[#0F172A]">
                Belum ada riwayat kuis
              </p>
              <p className="text-xs text-[#64748B]">
                Selesaikan kuis di halaman Practice untuk melihat skor dan pembahasan di sini.
              </p>
              <Button to="/practice" variant="outline" size="sm">
                Mulai Kuis Pertama
              </Button>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
              {state.quizHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <h3 className="font-bold text-[#0F172A]">{item.category}</h3>
                    <div className="flex items-center gap-2 text-[#64748B] mt-0.5">
                      <span>{item.dateKey}</span>
                      <span>•</span>
                      <span>{item.correctAnswers}/{item.totalQuestions} benar</span>
                      {item.timeSpentSeconds > 0 && <span>• {item.timeSpentSeconds}s</span>}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono font-bold text-[#0F172A] bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-lg">
                      {item.scorePercentage}%
                    </span>
                    {item.xpEarned > 0 && (
                      <Badge tone="emerald" mono size="xs">
                        +{item.xpEarned} XP
                      </Badge>
                    )}
                    {item.reviewItems && item.reviewItems.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setReviewAttempt(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#4F46E5] font-semibold text-[#4F46E5] cursor-pointer"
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

        {/* Achievements */}
        <section className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-7 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                Pencapaian
              </h2>
            </div>
            <span className="text-xs font-mono text-[#64748B]">
              {unlockedCount} / {achievements.length} Terbuka
            </span>
          </div>

          <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
            {achievements.map((badge) => (
              <div
                key={badge.id}
                className={`p-3 rounded-2xl border flex items-start gap-3 ${badge.unlocked
                    ? 'bg-white border-[#10B981]/30'
                    : 'bg-[#FAF9F5] border-[#E2E8F0] opacity-70'
                  }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${badge.unlocked
                      ? 'bg-[#10B981]/15 border-[#10B981]/30 text-[#10B981]'
                      : 'bg-white border-[#E2E8F0] text-[#94A3B8]'
                    }`}
                >
                  {badge.unlocked ? <CheckCircle2 className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-bold text-[#0F172A]">{badge.title}</h3>
                    <Badge tone={badge.unlocked ? 'emerald' : 'slate'} size="xs">
                      {badge.unlocked ? 'Unlocked' : 'Locked'}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-[#64748B] mt-0.5">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Collapsible Data Management Accordion */}
      <section className="bg-white border border-[#E2E8F0] rounded-3xl p-6 shadow-2xs">
        <button
          type="button"
          onClick={() => setShowDataManagement((prev) => !prev)}
          className="w-full flex items-center justify-between text-left cursor-pointer"
        >
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">
              Manajemen Data & Cadangan Progres (Export / Import / Reset)
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Kelola file progres JSON Anda atau reset data aplikasi dengan aman.
            </p>
          </div>
          {showDataManagement ? (
            <ChevronUp className="w-5 h-5 text-[#64748B]" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[#64748B]" />
          )}
        </button>

        {showDataManagement && (
          <div className="pt-5 mt-4 border-t border-[#E2E8F0] space-y-4">
            {importError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                {importError}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  icon={Download}
                  iconPosition="left"
                  onClick={handleExportJson}
                >
                  Ekspor Progres JSON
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
                  Impor Progres JSON
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setResetStep(1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Progres</span>
              </button>
            </div>
          </div>
        )}
      </section>


      {/* Import Candidate Confirmation Modal */}
      <Modal
        isOpen={Boolean(importCandidate)}
        onClose={() => setImportCandidate(null)}
        title="Konfirmasi Impor Progres"
        subtitle="Data progres baru akan menggantikan progres yang ada saat ini."
      >
        <div className="space-y-4 text-xs">
          <p className="text-[#0F172A]">
            File cadangan valid ditemukan. Apakah Anda yakin ingin memulihkan progres dari file ini?
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setImportCandidate(null)}>
              Batal
            </Button>
            <Button variant="primary" size="sm" onClick={handleConfirmImport}>
              Impor Sekarang
            </Button>
          </div>
        </div>
      </Modal>

      {/* Safe 2-Step Reset Progress Modal */}
      <Modal
        isOpen={resetStep > 0}
        onClose={() => setResetStep(0)}
        title={resetStep === 1 ? 'Konfirmasi Reset Progres (Langkah 1/2)' : 'Peringatan Terakhir (Langkah 2/2)'}
        subtitle="Tindakan ini akan mengembalikan seluruh progres belajar dan riwayat kuis ke kondisi awal."
      >
        <div className="space-y-4 text-xs">
          {resetStep === 1 ? (
            <p className="text-[#0F172A] leading-relaxed">
              Apakah Anda yakin ingin mereset seluruh data pembelajaran Anda? Seluruh materi yang telah diselesaikan, XP, dan riwayat kuis akan dihapus dari peramban ini.
            </p>
          ) : (
            <p className="text-rose-700 font-semibold leading-relaxed">
              Peringatan: Tindakan ini tidak dapat dibatalkan. Pastikan Anda sudah mengekspor file cadangan jika masih ingin menyimpan progres Anda sebelumnya.
            </p>
          )}

          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setResetStep(0)}>
              Batalkan
            </Button>
            {resetStep === 1 ? (
              <Button variant="danger" size="sm" onClick={() => setResetStep(2)}>
                Lanjut ke Konfirmasi Akhir
              </Button>
            ) : (
              <Button variant="danger" size="sm" onClick={handleConfirmReset}>
                Ya, Reset Seluruh Progres
              </Button>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}
