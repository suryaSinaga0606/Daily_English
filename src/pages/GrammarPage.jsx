import React, { useState, useMemo } from 'react';
import { BookOpen, Terminal, Sparkles, BookmarkCheck } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import SearchInput from '../components/common/SearchInput';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import AudioControlBar from '../components/common/AudioControlBar';
import GrammarTopicCard from '../components/cards/GrammarTopicCard';
import GrammarDetailDrawer from '../components/learning/GrammarDetailDrawer';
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
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [activeTopic, setActiveTopic] = useState(ALL_GRAMMAR_AND_BASIC[0]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);

  const { state } = useLearningStorage();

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
    setActiveTopic(topic);
    setIsDrawerOpen(true);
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
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${showBookmarkedOnly
                ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
              }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>Bookmarked Only</span>
          </button>
        </div>
      </div>

      {/* Inline Featured Material Detail Preview */}
      {activeTopic && (
        <section
          aria-label="Featured Grammar Material Layout"
          className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 mb-10 shadow-2xs"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#E2E8F0]">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge tone="indigo">Materi Terpilih</Badge>
                <Badge tone="slate">{activeTopic.category}</Badge>
                <Badge tone="emerald" mono>
                  CEFR {activeTopic.cefr}
                </Badge>
              </div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                {activeTopic.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
                {activeTopic.explanation}
              </p>
            </div>

            <Button
              variant="primary"
              size="sm"
              icon={BookOpen}
              iconPosition="left"
              onClick={() => setIsDrawerOpen(true)}
            >
              Buka Materi & Latihan
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 p-4 rounded-xl bg-[#0F172A] text-white flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#10B981] uppercase tracking-wider mb-2">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Rumus & Pola</span>
                </div>
                <code className="font-mono text-xs sm:text-sm text-[#FAF9F5] leading-relaxed block">
                  {activeTopic.formula}
                </code>
              </div>
              <span className="text-[11px] text-[#94A3B8] mt-4 block">
                Estimasi belajar: {activeTopic.estimatedMinutes || 10} menit
              </span>
            </div>

            <div className="lg:col-span-7 p-4 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] flex flex-col justify-between">
              <div>
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#4F46E5] mb-1.5">
                  Contoh Utama
                </span>
                <p className="text-sm font-semibold text-[#0F172A]">
                  “{activeTopic.examples[0]?.en}”
                </p>
                <p className="text-xs text-[#475569] mt-1">
                  {activeTopic.examples[0]?.id}
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] font-mono text-[#475569]">
                <span className="truncate mr-2">{activeTopic.examples[0]?.annotation}</span>
                <span className="text-[#4F46E5] font-semibold shrink-0">
                  {activeTopic.quiz?.length || 0} Soal Latihan →
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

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
              Klik kartu mana saja untuk membaca materi lengkap & kuis
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTopics.map((topic) => (
              <GrammarTopicCard
                key={topic.id}
                topic={topic}
                isSelected={activeTopic?.id === topic.id}
                onSelect={handleOpenTopic}
              />
            ))}
          </div>
        </>
      )}

      {/* Detail Material Modal / Drawer */}
      <GrammarDetailDrawer
        topic={activeTopic}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onSpeak={speak}
        speakingText={speakingText}
      />
    </div>
  );
}
