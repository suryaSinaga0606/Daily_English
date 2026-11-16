import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, Bookmark, BookmarkCheck, CheckCircle2 } from 'lucide-react';
import Badge from '../common/Badge';
import { getLevelBadgeTone } from '../../utils/formatters';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

export default function VocabularyCard({
  item,
  isBookmarked,
  isMastered,
  onToggleBookmark,
  onToggleMastered,
  onSpeak,
  speakingText,
}) {
  const { cardHover } = useReducedMotionSafe();
  const levelTone = getLevelBadgeTone(item.cefr);
  const isSpeakingWord = speakingText === item.word;

  return (
    <motion.article
      whileHover={cardHover}
      className={`bg-white border rounded-2xl p-6 flex flex-col justify-between shadow-2xs transition-colors ${
        isMastered
          ? 'border-[#10B981]/40 bg-[#10B981]/[0.02]'
          : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
      }`}
    >
      <div>
        {/* Top Row: CEFR + Part of Speech + Mastered + Audio + Bookmark */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1.5">
            <Badge tone={levelTone} mono>
              {item.cefr}
            </Badge>
            <Badge tone="slate">{item.partOfSpeech}</Badge>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleMastered && onToggleMastered(item.id)}
              aria-label={isMastered ? 'Unmark as mastered' : 'Mark as mastered'}
              title={isMastered ? 'Sudah Dikuasai' : 'Tandai Dikuasai'}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isMastered
                  ? 'bg-[#10B981]/12 text-[#047857] border-[#10B981]/35'
                  : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onSpeak && onSpeak(item.word)}
              aria-label={`Listen to pronunciation of ${item.word}`}
              title="Dengarkan pengucapan"
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isSpeakingWord
                  ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                  : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
              }`}
            >
              <Volume2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark && onToggleBookmark(item.id)}
              aria-label={
                isBookmarked
                  ? `Remove ${item.word} from bookmarks`
                  : `Bookmark ${item.word}`
              }
              title={isBookmarked ? 'Tersimpan di bookmark' : 'Simpan ke bookmark'}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                  : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
              }`}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-4 h-4" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Word & Phonetic Area */}
        <div className="mb-3.5">
          <h3 className="text-xl font-bold text-[#0F172A] tracking-tight">
            {item.word}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono text-xs text-[#4F46E5] bg-[#4F46E5]/8 px-2 py-0.5 rounded-md">
              {item.phonetic}
            </span>
            <span className="text-[11px] text-[#475569] truncate">
              {item.category}
            </span>
          </div>
        </div>

        {/* Meaning Area */}
        <div className="mb-4 space-y-1">
          <p className="text-sm font-semibold text-[#0F172A]">
            {item.meaningId}
          </p>
        </div>
      </div>

      {/* Example Sentence Area */}
      <div className="pt-4 border-t border-[#E2E8F0] space-y-2.5">
        <div className="p-3 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0]">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs text-[#0F172A] italic leading-relaxed">
              “{item.example}”
            </p>
            <button
              type="button"
              onClick={() => onSpeak && onSpeak(item.example)}
              aria-label={`Listen to example for ${item.word}`}
              className={`p-1 rounded-md shrink-0 cursor-pointer transition-colors ${
                speakingText === item.example
                  ? 'text-[#4F46E5]'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] text-[#475569] mt-1">{item.exampleId}</p>
        </div>

        {item.synonyms && item.synonyms.length > 0 && (
          <div className="flex flex-wrap items-center gap-1">
            <span className="text-[10px] font-mono text-[#475569] mr-1">Sinonim:</span>
            {item.synonyms.map((syn) => (
              <span
                key={syn}
                className="text-[10px] font-mono text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 rounded-md"
              >
                {syn}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
