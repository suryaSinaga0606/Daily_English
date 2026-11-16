import React, { useState } from 'react';
import {
  Award,
  RotateCcw,
  BarChart3,
  Sparkles,
  CheckCircle2,
  XCircle,
  Info,
  ChevronDown,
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
}) {
  const [showReview, setShowReview] = useState(false);
  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
  const xpEarned = score * 40;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="bg-white border border-[#E2E8F0] rounded-3xl p-8 sm:p-10 text-center shadow-xs space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-[#4F46E5]/10 border border-[#4F46E5]/20 flex items-center justify-center mx-auto text-[#4F46E5]">
          <Award className="w-7 h-7" />
        </div>

        <div>
          <Badge tone="emerald" className="mb-3">
            <Sparkles className="w-3 h-3" />
            Sesi Latihan Selesai
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            {modeTitle}
          </h2>
        </div>

        {/* Placement Test Recommendation Card if applicable */}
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
            <div className="pt-2 flex items-start gap-2 text-[11px] text-[#475569] border-t border-[#E2E8F0]">
              <Info className="w-3.5 h-3.5 text-[#4F46E5] shrink-0 mt-0.5" />
              <span>
                Catatan: Hasil ini merupakan estimasi kemampuan awal untuk membantu Anda memilih materi, bukan sertifikasi CEFR resmi.
              </span>
            </div>
          </div>
        )}

        {/* Score Metrics Grid */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto">
          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#475569] block mb-1">
              Skor
            </span>
            <span className="text-xl sm:text-2xl font-extrabold text-[#0F172A] font-mono">
              {score} / {total}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#475569] block mb-1">
              Akurasi
            </span>
            <span className="text-xl sm:text-2xl font-extrabold text-[#10B981] font-mono">
              {accuracy}%
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#475569] block mb-1">
              Sesi XP
            </span>
            <span className="text-xl sm:text-2xl font-extrabold text-[#4F46E5] font-mono">
              +{xpEarned}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="primary"
            icon={RotateCcw}
            iconPosition="left"
            onClick={onRestart}
          >
            Ulangi Latihan
          </Button>

          {reviewItems.length > 0 && (
            <Button
              variant="outline"
              icon={ChevronDown}
              iconPosition="right"
              onClick={() => setShowReview((prev) => !prev)}
            >
              {showReview ? 'Tutup Review Jawaban' : `Review Jawaban (${reviewItems.length})`}
            </Button>
          )}

          <Button
            variant="ghost"
            to={placementResult?.recommendedRoute || '/progress'}
            icon={BarChart3}
            iconPosition="left"
          >
            {placementResult ? 'Ke Materi Rekomendasi' : 'Lihat Progress'}
          </Button>
        </div>
      </div>

      {/* Review Jawaban Panel */}
      {showReview && reviewItems.length > 0 && (
        <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xs">
          <h3 className="text-base font-bold text-[#0F172A]">
            Pembahasan & Review Jawaban
          </h3>
          {reviewItems.map((rev, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border space-y-1.5 text-xs ${
                rev.isCorrect
                  ? 'bg-[#10B981]/5 border-[#10B981]/25'
                  : 'bg-[#F43F5E]/5 border-[#F43F5E]/25'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-[#0F172A] text-sm">
                  {idx + 1}. {rev.prompt}
                </p>
                {rev.isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#F43F5E] shrink-0 mt-0.5" />
                )}
              </div>
              <p className="text-[#475569]">
                <strong>Jawaban Anda:</strong> {rev.userAnswer}
                {!rev.isCorrect && (
                  <span className="ml-2 text-[#047857]">
                    · <strong>Kunci:</strong> {rev.correctAnswer}
                  </span>
                )}
              </p>
              <p className="text-[#475569] leading-relaxed">{rev.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
