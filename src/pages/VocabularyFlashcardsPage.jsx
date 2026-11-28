import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Filter, Layers } from 'lucide-react';
import Badge from '../components/common/Badge';
import AudioControlBar from '../components/common/AudioControlBar';
import FlashcardDeck from '../components/learning/FlashcardDeck';
import { VOCABULARY_CATEGORIES } from '../utils/constants';
import { VOCABULARY_BANK } from '../data/vocabulary';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningStorage } from '../context/LearningStorageContext';

const CEFR_FILTER_OPTIONS = ['All CEFR', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export default function VocabularyFlashcardsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedCefr, setSelectedCefr] = useState('All CEFR');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'unmastered' | 'bookmarked'

  const {
    speak,
    speakingText,
    accent,
    setAccent,
    rate,
    setRate,
    isSupported,
    audioStatusMessage,
  } = useSpeechSynthesis();

  const {
    state,
    toggleBookmarkVocab,
    toggleMasteredVocab,
  } = useLearningStorage();

  const bookmarkedVocabIds = state.bookmarkedVocabulary;
  const masteredVocabIds = state.masteredVocabulary;

  const filteredItems = useMemo(() => {
    return VOCABULARY_BANK.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All Categories' ||
        item.category === selectedCategory;

      const matchesCefr =
        selectedCefr === 'All CEFR' || item.cefr === selectedCefr;

      const isBookmarked = bookmarkedVocabIds.includes(item.id);
      const isMastered = masteredVocabIds.includes(item.id);

      const matchesFilter =
        filterMode === 'all' ||
        (filterMode === 'bookmarked' && isBookmarked) ||
        (filterMode === 'unmastered' && !isMastered);

      return matchesCategory && matchesCefr && matchesFilter;
    });
  }, [selectedCategory, selectedCefr, filterMode, bookmarkedVocabIds, masteredVocabIds]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Header & Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <Link
          to="/vocabulary"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#4F46E5]" />
          <span>Kembali ke Daftar Kosakata</span>
        </Link>

        <div className="flex items-center gap-2">
          <AudioControlBar
            accent={accent}
            onChangeAccent={setAccent}
            rate={rate}
            onChangeRate={setRate}
            isSupported={isSupported}
            audioStatusMessage={audioStatusMessage}
            compact
          />
        </div>
      </div>

      {/* Deck Filter Controls Bar */}
      <div className="p-4 rounded-3xl bg-white border border-[#E2E8F0] shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={filterMode}
            onChange={(e) => setFilterMode(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] cursor-pointer"
          >
            <option value="all">Semua Kosakata ({VOCABULARY_BANK.length})</option>
            <option value="unmastered">
              Belum Hafal ({Math.max(0, VOCABULARY_BANK.length - masteredVocabIds.length)})
            </option>
            <option value="bookmarked">Bookmarked ({bookmarkedVocabIds.length})</option>
          </select>

          <select
            value={selectedCefr}
            onChange={(e) => setSelectedCefr(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] cursor-pointer"
          >
            {CEFR_FILTER_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <span className="text-xs font-mono text-[#64748B]">
          {filteredItems.length} Kartu dalam Dek
        </span>
      </div>

      {/* Full-Focus Flashcard Arena */}
      {filteredItems.length > 0 ? (
        <FlashcardDeck
          items={filteredItems}
          bookmarkedIds={bookmarkedVocabIds}
          masteredIds={masteredVocabIds}
          onToggleBookmark={toggleBookmarkVocab}
          onToggleMastered={toggleMasteredVocab}
          onSpeak={speak}
          speakingText={speakingText}
        />
      ) : (
        <div className="p-8 rounded-3xl bg-white border border-[#E2E8F0] text-center space-y-3 shadow-2xs">
          <p className="text-sm font-semibold text-[#0F172A]">
            Tidak ada kartu kosakata dalam filter ini
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterMode('all');
              setSelectedCefr('All CEFR');
              setSelectedCategory('All Categories');
            }}
            className="px-4 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-semibold cursor-pointer"
          >
            Tampilkan Semua Kartu
          </button>
        </div>
      )}
    </div>
  );
}
