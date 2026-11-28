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
      className={`bg-white border rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-2xs transition-colors ${isMastered
          ? 'border-[#10B981]/40 bg-[#10B981]/[0.02]'
          : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
        }`}
    >
      <div>
        {/* Top Row: Max 2 badges on surface (CEFR + Part of Speech) and clean actions */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-1.5">
            <Badge tone={levelTone} mono size="xs">
              {item.cefr}
            </Badge>
            <Badge tone="slate" size="xs">{item.partOfSpeech}</Badge>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onToggleMastered && onToggleMastered(item.id)}
              aria-label={isMastered ? 'Unmark as mastered' : 'Mark as mastered'}
              title={isMastered ? 'Sudah Dikuasai (+5 XP)' : 'Tandai Dikuasai (+5 XP)'}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${isMastered
                  ? 'bg-[#10B981]/15 text-[#047857] border-[#10B981]/40'
                  : 'bg-[#FAF9F5] text-[#64748B] border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onSpeak && onSpeak(item.word)}
              aria-label={`Listen to pronunciation of ${item.word}`}
              title="Dengarkan pengucapan"
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${isSpeakingWord
                  ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                  : 'bg-[#FAF9F5] text-[#64748B] border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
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
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${isBookmarked
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                  : 'bg-[#FAF9F5] text-[#64748B] border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-3.5 h-3.5" />
              ) : (
                <Bookmark className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Word & Phonetic Area */}
        <div className="mb-3">
          <h3 className="text-xl font-extrabold text-[#0F172A] tracking-tight">
            {item.word}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono text-xs text-[#4F46E5] bg-[#4F46E5]/8 px-2 py-0.5 rounded-md">
              {item.phonetic}
            </span>
            <span className="text-[11px] text-[#64748B] truncate">
              {item.category}
            </span>
          </div>
        </div>

        {/* Meaning Area */}
        <div className="mb-3.5">
          <p className="text-sm font-semibold text-[#0F172A]">
            {item.meaningId}
          </p>
        </div>
      </div>

      {/* Example Sentence Area with quick speaker */}
      <div className="pt-3 border-t border-[#E2E8F0]">
        <div className="p-3 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0]">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs text-[#0F172A] italic leading-relaxed">
              &ldquo;{item.exampleSentence}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => onSpeak && onSpeak(item.exampleSentence)}
              aria-label="Listen to example sentence"
              title="Dengarkan kalimat contoh"
              className="p-1 rounded text-[#64748B] hover:text-[#4F46E5] shrink-0 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>
          {item.exampleTranslation && (
            <p className="text-[11px] text-[#64748B] mt-1.5 pt-1.5 border-t border-[#E2E8F0]/70">
              {item.exampleTranslation}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
