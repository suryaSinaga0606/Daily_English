import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  Bookmark,
  BookmarkCheck,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  CheckCircle2,
} from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { getLevelBadgeTone } from '../../utils/formatters';

export default function FlashcardDeck({
  items = [],
  bookmarkedIds = [],
  masteredIds = [],
  onToggleBookmark,
  onToggleMastered,
  onSpeak,
  speakingText,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [items.length]);

  if (!items.length) return null;

  const currentItem = items[currentIndex] || items[0];
  const isBookmarked = bookmarkedIds.includes(currentItem.id);
  const isMastered = masteredIds.includes(currentItem.id);
  const levelTone = getLevelBadgeTone(currentItem.cefr);
  const isSpeaking = speakingText === currentItem.word;

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleRandom = () => {
    if (items.length <= 1) return;
    setIsFlipped(false);
    const nextIdx = (currentIndex + 1 + Math.floor(Math.random() * (items.length - 1))) % items.length;
    setCurrentIndex(nextIdx);
  };

  return (
    <div className="max-w-2xl mx-auto my-4">
      <div className="flex items-center justify-between text-xs text-[#475569] mb-4 px-1">
        <span className="font-mono font-medium">
          Card {currentIndex + 1} of {items.length}
        </span>
        <span className="text-[#475569]">
          Klik kartu untuk membalik pertanyaan & jawaban
        </span>
      </div>

      {/* Interactive Flashcard Surface */}
      <div
        onClick={() => setIsFlipped((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
        aria-label={`Flashcard for ${currentItem.word}. Click to flip.`}
        className="bg-white border border-[#E2E8F0] hover:border-[#4F46E5]/40 rounded-3xl p-7 sm:p-10 min-h-[350px] flex flex-col justify-between shadow-sm cursor-pointer transition-all select-none relative overflow-hidden"
      >
        {/* Top Bar inside Flashcard */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2">
            <Badge tone={levelTone} mono>
              {currentItem.cefr}
            </Badge>
            <Badge tone="slate">{currentItem.partOfSpeech}</Badge>
            <span className="hidden sm:inline text-xs text-[#475569]">
              {currentItem.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleMastered && onToggleMastered(currentItem.id)}
              className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${isMastered
                  ? 'bg-[#10B981]/12 text-[#047857] border-[#10B981]/30'
                  : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isMastered ? 'Mastered' : 'Mark Mastered'}</span>
            </button>

            <button
              type="button"
              onClick={() => onSpeak && onSpeak(currentItem.word)}
              aria-label={`Pronounce ${currentItem.word}`}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${isSpeaking
                  ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                  : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
            >
              <Volume2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark && onToggleBookmark(currentItem.id)}
              aria-label="Toggle bookmark"
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${isBookmarked
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                  : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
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

        {/* Center Flip Content */}
        <AnimatePresence mode="wait">
          {!isFlipped ? (
            <motion.div
              key={`front-${currentItem.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="my-auto py-8 text-center"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#475569] block mb-2">
                Apa arti & penggunaan kata ini?
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-3">
                {currentItem.word}
              </h3>
              <span className="inline-block font-mono text-sm text-[#4F46E5] bg-[#4F46E5]/8 px-3.5 py-1 rounded-full">
                {currentItem.phonetic}
              </span>
            </motion.div>
          ) : (
            <motion.div
              key={`back-${currentItem.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="my-auto py-4 space-y-4"
            >
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#4F46E5] block mb-1">
                  Arti Bahasa Indonesia ({currentItem.word})
                </span>
                <p className="text-lg font-bold text-[#0F172A]">
                  {currentItem.meaningId}
                </p>
                {currentItem.synonyms && currentItem.synonyms.length > 0 && (
                  <p className="text-xs text-[#475569] mt-1">
                    <strong>Sinonim:</strong> {currentItem.synonyms.join(', ')}
                  </p>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-[#475569] mb-1">
                  Contoh Kalimat
                </span>
                <p className="text-sm text-[#0F172A] italic">
                  “{currentItem.example}”
                </p>
                <p className="text-xs text-[#475569] mt-1">
                  {currentItem.exampleId}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Flip Hint */}
        <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#475569]">
          <span>Sisi: {isFlipped ? 'Jawaban & Contoh' : 'Pertanyaan (Kosakata)'}</span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#4F46E5]">
            <RotateCw className="w-3.5 h-3.5" />
            <span>Flip Card</span>
          </span>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <Button
          variant="outline"
          size="md"
          icon={ChevronLeft}
          iconPosition="left"
          onClick={handlePrev}
        >
          Previous
        </Button>

        <Button
          variant="ghost"
          size="sm"
          icon={Shuffle}
          iconPosition="left"
          onClick={handleRandom}
        >
          Shuffle
        </Button>

        <Button
          variant="primary"
          size="md"
          icon={ChevronRight}
          iconPosition="right"
          onClick={handleNext}
        >
          Next Card
        </Button>
      </div>
    </div>
  );
}
