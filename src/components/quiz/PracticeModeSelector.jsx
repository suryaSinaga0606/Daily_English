import React from 'react';
import {
  BookOpen,
  Layers,
  Sparkles,
  Compass,
  Flame,
  RotateCw,
  Award,
  ArrowRight,
} from 'lucide-react';
import Badge from '../common/Badge';

export const PRACTICE_MODES = [
  {
    id: 'grammar-quiz',
    title: 'Grammar & Tenses Quiz',
    format: '10 Soal · Multiple Choice & Fill-in',
    badge: 'Grammar Core',
    tone: 'indigo',
    description:
      'Uji tata bahasa, auxiliary verbs, preposisi, dan 16 tenses dengan validasi instan ala Quizizz.',
    icon: BookOpen,
  },
  {
    id: 'sentence-builder',
    title: 'Sentence Builder',
    format: '5 Soal · Word Order Lab',
    badge: 'Syntax Lab',
    tone: 'emerald',
    description:
      'Susun potongan token kata acak menjadi kalimat bahasa Inggris yang tepat secara sintaksis.',
    icon: Layers,
  },
  {
    id: 'vocab-challenge',
    title: 'Vocabulary Challenge',
    format: '5 Soal · CEFR Lexicon',
    badge: 'Lexicon Sprint',
    tone: 'rose',
    description:
      'Cocokkan kosakata tematik, bisnis, dan akademik dengan makna serta konteks kalimat yang tepat.',
    icon: Sparkles,
  },
  {
    id: 'spaced-review',
    title: 'Spaced Review',
    format: '3 Soal · Ulasan Terjadwal',
    badge: '+10 XP / Hari',
    tone: 'amber',
    description:
      'Ulangi materi yang telah diselesaikan dengan rotasi adil untuk memperkuat retensi memori jangka panjang.',
    icon: RotateCw,
  },
  {
    id: 'final-assessment',
    title: 'Final Assessment Pemula',
    format: '12 Soal · 4 Format Lengkap',
    badge: 'Evaluasi Akhir',
    tone: 'indigo',
    description:
      'Ujian akhir komprehensif Jalur Pemula mencakup Pilihan Ganda, Isian, Susun Kata, dan Pemahaman Dialog.',
    icon: Award,
  },
  {
    id: 'placement-test',
    title: 'CEFR Placement Test',
    format: '12 Soal · A1–C2 Diagnostic',
    badge: 'Estimasi CEFR',
    tone: 'emerald',
    description:
      'Tes penempatan kemampuan awal untuk mengukur perkiraan tingkat kemahiran (A1–C2) dan rekomendasi rute belajar.',
    icon: Compass,
  },
  {
    id: 'daily-challenge',
    title: 'Daily Mixed Challenge',
    format: '5 Soal · Sprint Harian',
    badge: '+20 XP / Hari',
    tone: 'amber',
    description:
      'Tantangan harian kombinasi Vocabulary, Grammar, dan Tenses untuk menjaga streak belajar setiap hari.',
    icon: Flame,
  },
];

export default function PracticeModeSelector({ onSelectMode }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {PRACTICE_MODES.map((mode) => {
        const IconComponent = mode.icon;

        return (
          <div
            key={mode.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectMode(mode.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectMode(mode.id);
              }
            }}
            className="group bg-white border border-[#E2E8F0] hover:border-[#4F46E5] hover:ring-2 hover:ring-[#4F46E5]/15 rounded-3xl p-5 sm:p-6 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-all cursor-pointer select-none"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] group-hover:border-[#4F46E5]/30 group-hover:bg-[#4F46E5]/10 group-hover:text-[#4F46E5] flex items-center justify-center text-[#475569] transition-colors">
                  <IconComponent className="w-5 h-5" />
                </div>
                <Badge tone={mode.tone} size="xs">
                  {mode.badge}
                </Badge>
              </div>

              <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors mb-1 leading-snug">
                {mode.title}
              </h3>
              <span className="text-xs font-mono text-[#64748B] block mb-2.5">
                {mode.format}
              </span>
              <p className="text-xs text-[#475569] leading-relaxed mb-4">
                {mode.description}
              </p>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#4F46E5]">
              <span>Mulai Latihan</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
