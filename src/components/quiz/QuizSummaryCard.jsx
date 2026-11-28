import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  RotateCcw,
  BarChart3,
  Sparkles,
  CheckCircle2,
  XCircle,
  Info,
  ChevronDown,
  Flame,
  Clock,
  Compass,
  ArrowRight,
} from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';

export default function QuizSummaryCard({
  modeTitle,
  score,
  total,
  reviewItems = [],
  placementResult = null,
  onRestart,
  elapsedSeconds = null,
  maxStreak = 0,
  awardedXp = null,
}) {
  const [showReview, setShowReview] = useState(false);
  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
  const incorrectCount = Math.max(0, total - score);
  const displayXp = awardedXp !== null ? awardedXp : score * 4;

  const getPraiseMessage = () => {
    if (accuracy >= 90) return { title: 'Luar Biasa! Pemahaman Sempurna! 🎉', sub: 'Anda menguasai materi ini dengan sangat baik.' };
    if (accuracy >= 75) return { title: 'Kerja Bagus! Terus Pertahankan! 👏', sub: 'Pemahaman materi Anda sudah solid dan siap lanjut.' };
    if (accuracy >= 50) return { title: 'Awal yang Baik! Mari Review Jawaban 💪', sub: 'Tinjau pembahasan untuk memperbaiki bagian yang belum tepat.' };
    return { title: 'Terus Semangat! Latihan Membawa Hasil 🌱', sub: 'Jangan ragu membaca ulang materi dan coba ulangi kuis ini.' };
  };

  const praise = getPraiseMessage();

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Quizizz-Style Podium & Header Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-white border border-[#E2E8F0] rounded-3xl p-7 sm:p-10 text-center shadow-xs space-y-6 relative overflow-hidden"
      >
        {/* Decorative Top Accent */}
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#4F46E5] via-[#10B981] to-amber-400" />

        {/* Celebratory Icon */}
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[#4F46E5]/15 to-[#10B981]/15 border border-[#4F46E5]/30 flex items-center justify-center mx-auto text-[#4F46E5] shadow-2xs">
          <Award className="w-8 h-8" />
        </div>

        <div>
          <Badge tone={accuracy >= 75 ? 'emerald' : 'indigo'} className="mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            Sesi Latihan Selesai
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
            {praise.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1.5 max-w-md mx-auto">
            {modeTitle} · {praise.sub}
          </p>
        </div>

        {/* Placement Test CEFR Estimation Banner */}
        {placementResult && (
          <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#4F46E5]/30 text-left space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#4F46E5] font-bold">
                Estimasi Level Anda
              </span>
              <Badge tone="indigo" mono>
                CEFR {placementResult.cefr}
              </Badge>
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">
              {placementResult.tierName}
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              {placementResult.summary}
            </p>
            <div className="pt-2 flex items-start gap-2 text-[11px] text-[#64748B] border-t border-[#E2E8F0]">
              <Info className="w-3.5 h-3.5 text-[#4F46E5] shrink-0 mt-0.5" />
              <span>
                Catatan: Hasil ini merupakan estimasi awal mandiri untuk rekomendasi belajar, bukan sertifikasi resmi.
              </span>
            </div>
          </div>
        )}

        {/* Quizizz 4-Metric Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
          {/* Akurasi */}
          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] flex flex-col justify-center items-center">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] mb-1">
              Akurasi
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-[#10B981] font-mono">
              {accuracy}%
            </span>
          </div>

          {/* Skor */}
          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] flex flex-col justify-center items-center">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] mb-1">
              Benar / Total
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-mono">
              {score}/{total}
            </span>
          </div>

          {/* Puncak Streak */}
          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] flex flex-col justify-center items-center">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] mb-1 flex items-center gap-1">
              <Flame className="w-3 h-3 text-amber-500" />
              Streak
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-600 font-mono">
              {maxStreak > 0 ? `${maxStreak}x` : `${score}x`}
            </span>
          </div>

          {/* XP Diperoleh */}
          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] flex flex-col justify-center items-center">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] mb-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#4F46E5]" />
              XP Sesi
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-[#4F46E5] font-mono">
              +{displayXp}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="primary"
            size="lg"
            icon={RotateCcw}
            iconPosition="left"
            onClick={onRestart}
          >
            Main Lagi
          </Button>

          {reviewItems.length > 0 && (
            <Button
              variant="outline"
              size="lg"
              icon={ChevronDown}
              iconPosition="right"
              onClick={() => setShowReview((prev) => !prev)}
            >
              {showReview ? 'Tutup Pembahasan' : `Tinjau Pembahasan (${reviewItems.length})`}
            </Button>
          )}

          <Button
            variant="ghost"
            size="lg"
            to={placementResult?.recommendedRoute || '/progress'}
            icon={placementResult ? ArrowRight : BarChart3}
            iconPosition="right"
          >
            {placementResult ? 'Ke Materi Rekomendasi' : 'Ke Dashboard Progress'}
          </Button>
        </div>
      </motion.div>

      {/* Review Jawaban Accordion Panel */}
      <AnimatePresence>
        {showReview && reviewItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xs"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <h3 className="text-base font-bold text-[#0F172A]">
                Pembahasan & Review Jawaban
              </h3>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-[#047857] font-semibold">{score} Benar</span>
                <span>·</span>
                <span className="text-rose-600 font-semibold">{incorrectCount} Salah</span>
              </div>
            </div>

            <div className="space-y-3.5">
              {reviewItems.map((rev, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-2 ${rev.isCorrect
                      ? 'bg-[#10B981]/5 border-[#10B981]/25'
                      : 'bg-rose-50/50 border-rose-200'
                    }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-[#0F172A]">
                      <span className="text-[#64748B] mr-1.5 font-mono">#{idx + 1}</span>
                      {rev.prompt}
                    </p>
                    {rev.isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-[#047857] font-semibold shrink-0 text-xs">
                        <CheckCircle2 className="w-4 h-4" />
                        Benar
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-600 font-semibold shrink-0 text-xs">
                        <XCircle className="w-4 h-4" />
                        Kurang Tepat
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    <div className="p-2 rounded-lg bg-white border border-[#E2E8F0]">
                      <span className="text-[#64748B] block text-[10px] uppercase">Jawaban Anda:</span>
                      <span className={rev.isCorrect ? 'text-[#047857] font-bold' : 'text-rose-600 font-bold'}>
                        {rev.userAnswer || '(Tidak dijawab)'}
                      </span>
                    </div>
                    {!rev.isCorrect && (
                      <div className="p-2 rounded-lg bg-white border border-[#E2E8F0]">
                        <span className="text-[#64748B] block text-[10px] uppercase">Jawaban Benar:</span>
                        <span className="text-[#047857] font-bold">{rev.correctAnswer}</span>
                      </div>
                    )}
                  </div>

                  {rev.explanation && (
                    <p className="text-xs text-[#475569] pt-1 leading-relaxed border-t border-[#E2E8F0]/70">
                      💡 {rev.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
