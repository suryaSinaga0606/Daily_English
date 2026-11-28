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
  Command,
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

  const currentItem = items[currentIndex] || items[0];

  const handleNext = () => {
    if (!items.length) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    if (!items.length) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleRandom = () => {
    if (items.length <= 1) return;
    setIsFlipped(false);
    const nextIdx = (currentIndex + 1 + Math.floor(Math.random() * (items.length - 1))) % items.length;
    setCurrentIndex(nextIdx);
  };

  // Keyboard shortcut listeners (Space, ArrowLeft, ArrowRight, KeyA)
  useEffect(() => {
    if (!currentItem) return;

    const handleKeyDown = (e) => {
      // Do not trigger if typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        if (onSpeak && currentItem.word) {
          onSpeak(currentItem.word);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentItem, items.length, onSpeak]);

  if (!items.length || !currentItem) return null;

  const isBookmarked = bookmarkedIds.includes(currentItem.id);
  const isMastered = masteredIds.includes(currentItem.id);
  const levelTone = getLevelBadgeTone(currentItem.cefr);
  const isSpeaking = speakingText === currentItem.word;

  const handleMarkMasteredAndNext = () => {
    if (onToggleMastered) onToggleMastered(currentItem.id);
    handleNext();
  };

  return (
    <div className="max-w-2xl mx-auto my-4 space-y-4">
      <div className="flex items-center justify-between text-xs text-[#64748B] px-1">
        <span className="font-mono font-semibold text-[#0F172A]">
          Kartu {currentIndex + 1} dari {items.length}
        </span>
        <span className="text-[#64748B] hidden sm:inline">
          Klik kartu atau tekan [Spasi] untuk membalik
        </span>
      </div>

      {/* Interactive Flashcard Surface */}
      <div
        onClick={() => setIsFlipped((prev) => !prev)}
        role="button"
        tabIndex={0}
        aria-label={`Flashcard for ${currentItem.word}. Click to flip.`}
        className="bg-white border border-[#E2E8F0] hover:border-[#4F46E5]/40 rounded-3xl p-7 sm:p-10 min-h-[340px] flex flex-col justify-between shadow-2xs cursor-pointer transition-all select-none relative overflow-hidden"
      >
        {/* Top Bar inside Flashcard */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2">
            <Badge tone={levelTone} mono size="xs">
              {currentItem.cefr}
            </Badge>
            <Badge tone="slate" size="xs">{currentItem.partOfSpeech}</Badge>
            <span className="hidden sm:inline text-xs text-[#64748B]">
              {currentItem.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSpeak && onSpeak(currentItem.word)}
              aria-label={`Pronounce ${currentItem.word}`}
              title="Dengarkan pengucapan (Tekan A)"
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isSpeaking
                  ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                  : 'bg-[#FAF9F5] text-[#64748B] border-[#E2E8F0] hover:text-[#0F172A]'
              }`}
            >
              <Volume2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark && onToggleBookmark(currentItem.id)}
              aria-label="Toggle bookmark"
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                  : 'bg-[#FAF9F5] text-[#64748B] border-[#E2E8F0] hover:text-[#0F172A]'
              }`}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-4 h-4 text-[#4F46E5]" />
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
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="my-auto py-8 text-center"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#64748B] block mb-2">
                Ingat artinya?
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
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="my-auto py-6 space-y-3.5 text-center"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#10B981] font-semibold block">
                Arti & Makna
              </span>
              <h4 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
                {currentItem.meaningId}
              </h4>

              <div className="pt-3 border-t border-[#E2E8F0] max-w-md mx-auto text-left">
                <p className="text-xs sm:text-sm text-[#0F172A] italic leading-relaxed text-center">
                  &ldquo;{currentItem.exampleSentence}&rdquo;
                </p>
                {currentItem.exampleTranslation && (
                  <p className="text-xs text-[#64748B] text-center mt-1">
                    {currentItem.exampleTranslation}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom hint inside card */}
        <div className="text-center text-[11px] text-[#94A3B8] font-mono pt-2 border-t border-[#E2E8F0]/60">
          {isFlipped ? 'Klik kartu untuk kembali' : 'Klik kartu untuk melihat arti'}
        </div>
      </div>

      {/* Quick Action Buttons: Belum Hafal vs Sudah Hafal (+5 XP) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            icon={ChevronLeft}
            iconPosition="left"
            onClick={handlePrev}
          >
            Prev
          </Button>
          <Button
            variant="outline"
            size="sm"
            icon={Shuffle}
            iconPosition="left"
            onClick={handleRandom}
          >
            Acak
          </Button>
          <Button
            variant="outline"
            size="sm"
            icon={ChevronRight}
            iconPosition="right"
            onClick={handleNext}
          >
            Next
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 rounded-xl border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC] text-xs font-semibold cursor-pointer transition-colors"
          >
            Belum Hafal
          </button>
          <button
            type="button"
            onClick={handleMarkMasteredAndNext}
            className={`px-4 py-2 rounded-xl text-xs font-bold shadow-2xs cursor-pointer flex items-center gap-1.5 transition-all ${
              isMastered
                ? 'bg-[#10B981] text-white'
                : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
            <span>{isMastered ? 'Mastered (+5 XP)' : 'Sudah Hafal (+5 XP)'}</span>
          </button>
        </div>
      </div>

      {/* Visual Keyboard Shortcuts Helper */}
      <div className="text-center text-[11px] text-[#64748B] font-mono pt-1">
        Pintasan Keyboard:{' '}
        <kbd className="px-1.5 py-0.5 bg-white border border-[#CBD5E1] rounded text-[#0F172A] font-semibold">Spasi</kbd> Balik Kartu ·{' '}
        <kbd className="px-1.5 py-0.5 bg-white border border-[#CBD5E1] rounded text-[#0F172A] font-semibold">← / →</kbd> Navigasi ·{' '}
        <kbd className="px-1.5 py-0.5 bg-white border border-[#CBD5E1] rounded text-[#0F172A] font-semibold">A</kbd> Audio
      </div>
    </div>
  );
}
