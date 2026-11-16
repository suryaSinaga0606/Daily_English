import React, { useState, useMemo } from 'react';
import { Clock, BookmarkCheck } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import FilterBar from '../components/common/FilterBar';
import SearchInput from '../components/common/SearchInput';
import EmptyState from '../components/common/EmptyState';
import Badge from '../components/common/Badge';
import AudioControlBar from '../components/common/AudioControlBar';
import TenseCard from '../components/cards/TenseCard';
import TenseDetailView from '../components/learning/TenseDetailView';
import { TENSE_GROUPS, CEFR_LEVELS } from '../utils/constants';
import { TENSES_CURRICULUM } from '../data/tenses';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningStorage } from '../context/LearningStorageContext';

export default function TensesPage() {
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTense, setSelectedTense] = useState(TENSES_CURRICULUM[0]);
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

  const filteredTenses = useMemo(() => {
    return TENSES_CURRICULUM.filter((tense) => {
      const matchesGroup =
        selectedGroup === 'All' || tense.group === selectedGroup;

      const matchesLevel =
        selectedLevel === 'All' ||
        tense.level.toLowerCase().includes(selectedLevel.toLowerCase());

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        tense.name.toLowerCase().includes(q) ||
        tense.code.toLowerCase().includes(q) ||
        tense.explanation.toLowerCase().includes(q) ||
        tense.formulas.affirmative.toLowerCase().includes(q);

      const matchesBookmark =
        !showBookmarkedOnly || state.bookmarkedLessons.includes(tense.id);

      return matchesGroup && matchesLevel && matchesBookmark && matchesSearch;
    });
  }, [selectedGroup, selectedLevel, searchQuery, showBookmarkedOnly, state.bookmarkedLessons]);

  const groupedSections = useMemo(() => {
    const groups = ['Present', 'Past', 'Future', 'Past Future'];
    return groups
      .map((grp) => ({
        groupName: grp,
        items: filteredTenses.filter((t) => t.group === grp),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [filteredTenses]);

  const handleSelectTense = (tense) => {
    setSelectedTense(tense);
    const detailEl = document.getElementById('tense-detail-blueprint');
    if (detailEl) {
      detailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Temporal & Aspectual System"
        title="The 16 English"
        editorialAccent="Tenses"
        badge="16 Tenses · 80 Latihan Soal"
        description="Kuasai seluruh 16 tenses (Present, Past, Future, dan Past Future) lengkap dengan penjelasan Bahasa Indonesia, pola verbal & nominal, linimasa visual, kesalahan umum, perbandingan tense, dan 5 soal latihan per tense."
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

      {/* Interactive Detail Blueprint Area (Formula + Timeline + Examples + Quiz) */}
      <div id="tense-detail-blueprint" className="mb-10">
        <TenseDetailView
          tense={selectedTense}
          onSpeak={speak}
          speakingText={speakingText}
        />
      </div>

      {/* Filter Controls */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 mb-8 space-y-5 shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-5">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-2">
              Cari di 16 Tenses
            </label>
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cari nama tense, kode (T-01), atau rumus..."
            />
          </div>

          <div className="lg:col-span-7">
            <FilterBar
              label="Filter Kelompok Waktu"
              options={TENSE_GROUPS}
              activeValue={selectedGroup}
              onSelect={setSelectedGroup}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <FilterBar
            label="Filter Tingkat CEFR"
            options={CEFR_LEVELS}
            activeValue={selectedLevel}
            onSelect={setSelectedLevel}
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowBookmarkedOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                showBookmarkedOnly
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                  : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
              }`}
            >
              <BookmarkCheck className="w-3.5 h-3.5" />
              <span>Bookmarked</span>
            </button>
            <div className="text-xs text-[#475569] font-mono">
              Menampilkan {filteredTenses.length} dari 16 Tenses
            </div>
          </div>
        </div>
      </div>

      {/* Grouped 16-Tense Matrix */}
      {groupedSections.length === 0 ? (
        <EmptyState
          title="Tidak ada tense yang cocok dengan filter"
          description="Reset filter kelompok waktu atau CEFR untuk melihat seluruh matriks 16 tenses."
          onReset={() => {
            setSelectedGroup('All');
            setSelectedLevel('All');
            setSearchQuery('');
          }}
        />
      ) : (
        <div className="space-y-10">
          {groupedSections.map((section) => (
            <section key={section.groupName} className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#4F46E5]" />
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    {section.groupName} Timeframe
                  </h3>
                  <Badge tone="slate" mono>
                    {section.items.length} Tenses
                  </Badge>
                </div>
                <span className="text-xs text-[#475569] hidden sm:inline">
                  Simple · Continuous · Perfect · Perfect Continuous
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {section.items.map((tense) => (
                  <TenseCard
                    key={tense.id}
                    tense={tense}
                    isSelected={selectedTense?.id === tense.id}
                    onSelect={handleSelectTense}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
