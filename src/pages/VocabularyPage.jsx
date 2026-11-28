import React, { useState, useMemo, useEffect } from 'react';
import { Layers } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import SearchInput from '../components/common/SearchInput';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import AudioControlBar from '../components/common/AudioControlBar';
import VocabularyCard from '../components/cards/VocabularyCard';
import { VOCABULARY_CATEGORIES } from '../utils/constants';
import { VOCABULARY_BANK } from '../data/vocabulary';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningStorage } from '../context/LearningStorageContext';

const CEFR_FILTER_OPTIONS = ['All CEFR', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const PAGE_SIZE = 24;

export default function VocabularyPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedCefr, setSelectedCefr] = useState('All CEFR');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'bookmarked' | 'mastered' | 'unmastered'
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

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

  const statusTabs = [
    { id: 'all', label: 'All Words', count: VOCABULARY_BANK.length },
    { id: 'bookmarked', label: 'Bookmarked', count: bookmarkedVocabIds.length },
    { id: 'mastered', label: 'Mastered', count: masteredVocabIds.length },
    {
      id: 'unmastered',
      label: 'Not Yet Mastered',
      count: Math.max(0, VOCABULARY_BANK.length - masteredVocabIds.length),
    },
  ];

  const filteredItems = useMemo(() => {
    return VOCABULARY_BANK.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All Categories' ||
        item.category === selectedCategory;

      const matchesCefr =
        selectedCefr === 'All CEFR' || item.cefr === selectedCefr;

      const isBookmarked = bookmarkedVocabIds.includes(item.id);
      const isMastered = masteredVocabIds.includes(item.id);

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'bookmarked' && isBookmarked) ||
        (statusFilter === 'mastered' && isMastered) ||
        (statusFilter === 'unmastered' && !isMastered);

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.word.toLowerCase().includes(q) ||
        item.meaningId.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      return matchesCategory && matchesCefr && matchesStatus && matchesSearch;
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedCefr,
    statusFilter,
    bookmarkedVocabIds,
    masteredVocabIds,
  ]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, selectedCategory, selectedCefr, statusFilter]);

  const visibleGridItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setSelectedCefr('All CEFR');
    setStatusFilter('all');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Lexicon & Active Recall"
        title="CEFR Vocabulary"
        editorialAccent="Bank"
        badge={`${masteredVocabIds.length} / ${VOCABULARY_BANK.length} Mastered`}
        description="Kuasai 306 kosakata esensial lengkap dengan transkripsi fonetik IPA, arti Bahasa Indonesia, contoh kalimat, audio US/UK, mode flashcard layar penuh, serta penyimpanan Bookmark dan Mastered permanen."
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            <AudioControlBar
              accent={accent}
              onChangeAccent={setAccent}
              rate={rate}
              onChangeRate={setRate}
              isSupported={isSupported}
              audioStatusMessage={audioStatusMessage}
            />

            <Button
              to="/vocabulary/flashcards"
              variant="primary"
              size="sm"
              icon={Layers}
              iconPosition="left"
            >
              Buka Flashcard Arena
            </Button>
          </div>
        }
      />

      {/* Search & Filters */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 mb-8 space-y-5 shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-6">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-2">
              Cari Kata, Arti, atau Contoh Kalimat
            </label>
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cari kata (mis. achieve, serendipity, resilient)..."
            />
          </div>

          <div className="lg:col-span-6">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-2">
              Status Pembelajaran
            </label>
            <div className="flex flex-wrap gap-1.5">
              {statusTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E2E8F0] space-y-4">
          <FilterBar
            label="Filter Tingkat CEFR"
            options={CEFR_FILTER_OPTIONS}
            activeValue={selectedCefr}
            onSelect={setSelectedCefr}
          />
          <FilterBar
            label="Filter 18 Kategori Tematik"
            options={VOCABULARY_CATEGORIES}
            activeValue={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>
      </div>

      {/* Results View */}
      {filteredItems.length === 0 ? (
        <EmptyState
          title="Tidak ada kosakata yang cocok"
          description="Coba atur ulang filter CEFR, kategori, status, atau kata kunci pencarian Anda."
          onReset={handleReset}
        />
      ) : (
        <>
          <div className="flex items-center justify-between text-xs text-[#475569] mb-4 px-1">
            <span>
              Menampilkan <strong className="text-[#0F172A]">{visibleGridItems.length}</strong> dari{' '}
              {filteredItems.length} kosakata cocok
            </span>
            <span className="font-mono text-[11px]">
              {bookmarkedVocabIds.length} Bookmarked · {masteredVocabIds.length} Mastered (+5 XP/kata)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleGridItems.map((item) => (
              <VocabularyCard
                key={item.id}
                item={item}
                isBookmarked={bookmarkedVocabIds.includes(item.id)}
                isMastered={masteredVocabIds.includes(item.id)}
                onToggleBookmark={toggleBookmarkVocab}
                onToggleMastered={toggleMasteredVocab}
                onSpeak={speak}
                speakingText={speakingText}
              />
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 text-center">
              <Button
                variant="outline"
                size="md"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              >
                Muat Lebih Banyak ({filteredItems.length - visibleCount} tersisa)
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
