import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Flame, RotateCw, Zap } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import AudioControlBar from '../components/common/AudioControlBar';
import PracticeModeSelector from '../components/quiz/PracticeModeSelector';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningProgress } from '../hooks/useLearningProgress';

export default function PracticePage() {
  const navigate = useNavigate();
  const [isChallengeMode, setIsChallengeMode] = useState(false);

  const {
    accent,
    setAccent,
    rate,
    setRate,
    isSupported,
    audioStatusMessage,
  } = useSpeechSynthesis();

  const {
    todayDailyChallenge,
    spacedReview,
  } = useLearningProgress();

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Interactive Assessment"
        title="Practice &"
        editorialAccent="Quizizz Arena"
        badge="7 Modes · Tantangan & Santai"
        description="Pilih salah satu mode latihan di bawah untuk memasuki Arena Kuis fokus penuh berwaktu ala Quizizz dengan umpan balik instan, sistem streak combo, dan pembuktian pemahaman."
        actions={
          <div className="flex items-center gap-2.5">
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
              <span>{isChallengeMode ? 'Mode Tantangan (Berwaktu)' : 'Mode Santai (Tanpa Waktu)'}</span>
            </button>

            <AudioControlBar
              accent={accent}
              onChangeAccent={setAccent}
              rate={rate}
              onChangeRate={setRate}
              isSupported={isSupported}
              audioStatusMessage={audioStatusMessage}
            />
          </div>
        }
      />

      {/* Global Highlight & Status Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#4F46E5]/10 text-[#4F46E5] flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <strong className="block text-[#0F172A]">Plafon 30 XP / Kuis</strong>
            <span className="text-[#64748B]">Perlindungan anti-farming berbasis peningkatan skor</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <strong className="block text-[#0F172A]">
              {todayDailyChallenge ? 'Daily Challenge Selesai' : 'Daily Challenge Tersedia'}
            </strong>
            <span className="text-[#64748B]">
              {todayDailyChallenge ? 'Reward +20 XP sudah didapat' : '+20 XP bonus harian menanti Anda'}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#10B981]/10 text-[#047857] flex items-center justify-center shrink-0">
            <RotateCw className="w-4 h-4" />
          </div>
          <div>
            <strong className="block text-[#0F172A]">
              {spacedReview.isDue ? 'Spaced Review Siap (+10 XP)' : 'Spaced Review Terjadwal'}
            </strong>
            <span className="text-[#64748B]">
              {spacedReview.isDue ? 'Ulasan berkala siap dikerjakan' : `${spacedReview.unitIds?.length || 0} unit dalam antrean rotasi`}
            </span>
          </div>
        </div>
      </div>

      {/* Grid 7 Kartu Menu Latihan (Semua kartu netral sebagai pilihan) */}
      <section aria-labelledby="practice-modes-heading">
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 id="practice-modes-heading" className="text-base font-bold text-[#0F172A]">
            Pilih Mode Latihan:
          </h2>
          <span className="text-xs text-[#64748B] font-mono">
            7 Mode Pembelajaran
          </span>
        </div>

        <PracticeModeSelector
          onSelectMode={(modeId) => navigate(`/practice/${modeId}`)}
        />
      </section>
    </div>
  );
}
