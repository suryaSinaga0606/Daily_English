import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, BookmarkCheck } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import SearchInput from '../components/common/SearchInput';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';
import AudioControlBar from '../components/common/AudioControlBar';
import GrammarTopicCard from '../components/cards/GrammarTopicCard';
import { GRAMMAR_CATEGORIES, CEFR_LEVELS } from '../utils/constants';
import { BASIC_ENGLISH_TOPICS } from '../data/basicEnglish';
import { GRAMMAR_CURRICULUM } from '../data/grammar';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningStorage } from '../context/LearningStorageContext';

const ALL_GRAMMAR_AND_BASIC = [...BASIC_ENGLISH_TOPICS, ...GRAMMAR_CURRICULUM].map(
  (topic) => ({
    ...topic,
    summary: topic.explanation ? `${topic.explanation.slice(0, 145)}...` : topic.summary,
    readingTime: `${topic.estimatedMinutes || 10} min read`,
  })
);

export default function GrammarPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);

  const { state } = useLearningStorage();

  const {
    accent,
    setAccent,
    rate,
    setRate,
    isSupported,
    audioStatusMessage,
  } = useSpeechSynthesis();

  const filteredTopics = useMemo(() => {
    return ALL_GRAMMAR_AND_BASIC.filter((topic) => {
      const matchesCategory =
        selectedCategory === 'All Categories' ||
        topic.category === selectedCategory;

      const matchesLevel =
        selectedLevel === 'All' ||
        topic.level.toLowerCase().includes(selectedLevel.toLowerCase());

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.category.toLowerCase().includes(q) ||
        (topic.explanation || '').toLowerCase().includes(q) ||
        (topic.formula || '').toLowerCase().includes(q);

      const matchesBookmark =
        !showBookmarkedOnly || state.bookmarkedLessons.includes(topic.id);

      return matchesCategory && matchesLevel && matchesBookmark && matchesSearch;
    });
  }, [searchQuery, selectedCategory, selectedLevel, showBookmarkedOnly, state.bookmarkedLessons]);

  const handleOpenTopic = (topic) => {
    navigate(`/grammar/${topic.id}`);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setSelectedLevel('All');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Complete Syntax & Foundations"
        title="Basic English &"
        editorialAccent="Grammar"
        badge="15 Basic + 44 Grammar Units"
        description="Kurikulum lengkap dari dasar pemula (Alphabet, Pronouns, To Be) hingga tata bahasa tingkat lanjut (Conditionals, Passive, Inversion, Subjunctive) lengkap dengan contoh, terjemahan, dan latihan interaktif."
        actions={
          <AudioControlBar
            accent={accent}
            onChangeAccent={setAccent}
            rate={rate}
            onChangeRate={setRate}
            isSupported={isSupported}
            audioStatusMessage={audioStatusMessage}
          />
        }
      />

      {/* Search & Filters Panel */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 mb-8 space-y-5 shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-6">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-2">
              Cari Materi Basic English & Grammar
            </label>
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cari topik, kategori, atau rumus (mis. To Be, Conditionals, Inversion)..."
            />
          </div>

          <div className="lg:col-span-6">
            <FilterBar
              label="Filter Tingkat CEFR"
              options={CEFR_LEVELS}
              activeValue={selectedLevel}
              onSelect={setSelectedLevel}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <FilterBar
            label="Filter Kategori Kurikulum"
            options={GRAMMAR_CATEGORIES}
            activeValue={selectedCategory}
            onSelect={setSelectedCategory}
          />
          <button
            type="button"
            onClick={() => setShowBookmarkedOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
              showBookmarkedOnly
                ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>Bookmarked Only</span>
          </button>
        </div>
      </div>

      {/* Catalog Grid */}
      {filteredTopics.length === 0 ? (
        <EmptyState
          title="Tidak ada topik yang cocok"
          description="Coba hapus kata kunci pencarian atau pilih 'All Categories' dan 'All Levels'."
          onReset={handleResetFilters}
        />
      ) : (
        <>
          <div className="flex items-center justify-between text-xs text-[#475569] mb-4 px-1">
            <span>
              Menampilkan <strong className="text-[#0F172A]">{filteredTopics.length}</strong> dari{' '}
              {ALL_GRAMMAR_AND_BASIC.length} unit pembelajaran
            </span>
            <span className="inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#4F46E5]" />
              Klik kartu untuk membuka materi & kuis di halaman penuh
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTopics.map((topic) => (
              <GrammarTopicCard
                key={topic.id}
                topic={topic}
                isSelected={false}
                onSelect={handleOpenTopic}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
