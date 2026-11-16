import React from 'react';
import { BookOpen, Layers, Sparkles, Compass, Flame, RotateCw, Award } from 'lucide-react';
import Badge from '../common/Badge';

const MODES = [
  {
    id: 'grammar-quiz',
    title: 'Grammar & Tenses Quiz',
    subtitle: 'MC · Fill Blank · Correction',
    description: 'Uji tata bahasa, preposisi, dan 16 tenses dengan validasi pilihan ganda, isian, dan perbaikan kalimat.',
    icon: BookOpen,
  },
  {
    id: 'sentence-builder',
    title: 'Sentence Builder',
    subtitle: 'Word Order Lab',
    description: 'Susun token kata acak menjadi kalimat bahasa Inggris yang tepat secara sintaksis.',
    icon: Layers,
  },
  {
    id: 'vocab-challenge',
    title: 'Vocabulary Challenge',
    subtitle: 'CEFR Lexicon Precision',
    description: 'Cocokkan kosakata akademik, bisnis, dan idiom dengan arti serta konteks yang tepat.',
    icon: Sparkles,
  },
  {
    id: 'spaced-review',
    title: 'Spaced Review',
    subtitle: 'Ulasan Berkala (+10 XP)',
    description: 'Ulangi 3 soal dari materi yang telah Anda selesaikan dengan rotasi adil.',
    icon: RotateCw,
  },
  {
    id: 'final-assessment',
    title: 'Final Assessment Pemula',
    subtitle: '12 Soal · 4 Format',
    description: 'Evaluasi akhir Jalur Pemula: Pilihan Ganda, Isian, Susun Kata, dan Dialog.',
    icon: Award,
  },
  {
    id: 'placement-test',
    title: 'CEFR Placement Test',
    subtitle: 'Level Estimator (A1–C2)',
    description: 'Identifikasi estimasi kemampuan awal Anda (non-sertifikasi resmi).',
    icon: Compass,
  },
  {
    id: 'daily-challenge',
    title: 'Daily Challenge',
    subtitle: 'Mixed Daily Sprint',
    description: 'Tantangan harian gabungan Vocabulary, Grammar, dan Tenses.',
    icon: Flame,
  },
];

export default function PracticeModeSelector({ activeMode, onSelectMode }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8">
      {MODES.map((mode) => {
        const IconComponent = mode.icon;
        const isActive = activeMode === mode.id;

        return (
          <button
            key={mode.id}
            type="button"
            onClick={() => onSelectMode(mode.id)}
            className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
              isActive
                ? 'bg-white border-[#4F46E5] ring-2 ring-[#4F46E5]/15 shadow-xs'
                : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                    isActive
                      ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                      : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                </div>
                <Badge tone={isActive ? 'indigo' : 'slate'} size="xs">
                  {isActive ? 'Active' : mode.subtitle.split(' ')[0]}
                </Badge>
              </div>

              <h3 className="text-sm font-bold text-[#0F172A] mb-1">
                {mode.title}
              </h3>
              <p className="text-[11px] text-[#475569] leading-relaxed">
                {mode.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
