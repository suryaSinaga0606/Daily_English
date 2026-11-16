import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, BookOpen, MessageSquareQuote, Terminal } from 'lucide-react';
import Badge from '../common/Badge';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

export default function DailyHighlightCard({
  variant = 'word',
  data,
  onSpeak,
  speakingText,
}) {
  const { cardHover } = useReducedMotionSafe();

  if (variant === 'grammar') {
    return (
      <motion.article
        whileHover={cardHover}
        className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between shadow-2xs hover:border-[#CBD5E1] transition-colors"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <Badge tone="emerald">
              <Terminal className="w-3 h-3" />
              {data.type}
            </Badge>
            <Badge tone="slate" mono>
              {data.cefr}
            </Badge>
          </div>

          <h3 className="text-lg font-bold text-[#0F172A] mb-2">{data.title}</h3>

          <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] font-mono text-xs text-[#4F46E5] mb-3 leading-relaxed">
            {data.formula}
          </div>

          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
            {data.summaryId}
          </p>
        </div>

        <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5 text-xs">
          <div className="flex items-start gap-2 text-[#047857]">
            <span className="font-mono font-bold shrink-0">✓</span>
            <span className="italic">“{data.correctExample}”</span>
          </div>
          <div className="flex items-start gap-2 text-[#BE123C]/80">
            <span className="font-mono font-bold shrink-0">✕</span>
            <span className="line-through">“{data.incorrectExample}”</span>
          </div>
        </div>
      </motion.article>
    );
  }

  const isIdiom = variant === 'idiom';
  const titleText = isIdiom ? data.phrase : data.word;
  const isSpeaking = speakingText === titleText;

  return (
    <motion.article
      whileHover={cardHover}
      className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between shadow-2xs hover:border-[#CBD5E1] transition-colors"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <Badge tone={isIdiom ? 'amber' : 'indigo'}>
            {isIdiom ? (
              <MessageSquareQuote className="w-3 h-3" />
            ) : (
              <BookOpen className="w-3 h-3" />
            )}
            {data.type}
          </Badge>
          <div className="flex items-center gap-1.5">
            <Badge tone="slate" mono>
              {data.cefr}
            </Badge>
            <button
              type="button"
              onClick={() => onSpeak && onSpeak(titleText)}
              aria-label={`Listen to pronunciation of ${titleText}`}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                isSpeaking
                  ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                  : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="mb-3">
          <h3 className="text-xl font-bold text-[#0F172A] tracking-tight">
            {titleText}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono text-xs text-[#4F46E5]">{data.phonetic}</span>
            <span className="text-[#CBD5E1]">•</span>
            <span className="text-xs text-[#475569]">
              {isIdiom ? data.register : data.partOfSpeech}
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm font-medium text-[#0F172A] mb-1">
          {data.meaningId}
        </p>
        <p className="text-xs text-[#475569] leading-relaxed mb-4">
          {data.definitionEn}
        </p>
      </div>

      <div className="pt-3 border-t border-[#E2E8F0] bg-[#FAF9F5]/60 -mx-6 -mb-6 p-4 rounded-b-2xl">
        <p className="text-xs text-[#0F172A] italic leading-relaxed">
          “{data.example}”
        </p>
        <p className="text-[11px] text-[#475569] mt-1">{data.exampleTranslation}</p>
      </div>
    </motion.article>
  );
}
