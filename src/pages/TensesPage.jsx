import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookmarkCheck } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import SearchInput from '../components/common/SearchInput';
import EmptyState from '../components/common/EmptyState';
import AudioControlBar from '../components/common/AudioControlBar';
import TenseCard from '../components/cards/TenseCard';
import { TENSES_CURRICULUM } from '../data/tenses';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningStorage } from '../context/LearningStorageContext';

export default function TensesPage() {
  const navigate = useNavigate();
  // Default to 'Present' so the user only sees 4 cards at a time, avoiding visual clutter
  const [selectedGroup, setSelectedGroup] = useState('Present');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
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

  const handleSelectTense = (tense) => {
    navigate(`/tenses/${tense.id}`);
  };

  const timeframeTabs = [
    { id: 'Present', label: 'Present (4)', desc: 'Masa Kini' },
    { id: 'Past', label: 'Past (4)', desc: 'Masa Lampau' },
    { id: 'Future', label: 'Future (4)', desc: 'Masa Depan' },
    { id: 'Past Future', label: 'Past Future (4)', desc: 'Rencana Lampau' },
    { id: 'All', label: 'Semua (16)', desc: 'Matriks Lengkap' },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Temporal & Aspectual System"
        title="The 16 English"
        editorialAccent="Tenses"
        badge="16 Tenses · 4 Kelompok Waktu"
        description="Kuasai seluruh 16 tenses lengkap dengan linimasa visual, rumus verbal & nominal, contoh audio, dan latihan kuis interaktif di halaman penuh."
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

      {/* Timeframe Tabs & Search Filter Header */}
      <div className="bg-white border border-[#E2E8F0] rounded-3xl p-5 sm:p-6 space-y-5 shadow-2xs">
        {/* 4 Timeframe Main Navigation Tabs */}
        <div>
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
            Pilih Kelompok Waktu:
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {timeframeTabs.map((tab) => {
              const isActive = selectedGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedGroup(tab.id)}
                  className={`px-3.5 py-2.5 rounded-2xl border text-left transition-all cursor-pointer ${isActive
                      ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-xs'
                      : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                    }`}
                >
                  <span className="block font-bold text-xs">{tab.label}</span>
                  <span className={`block text-[10px] ${isActive ? 'text-slate-300' : 'text-[#94A3B8]'}`}>
                    {tab.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary Search & Bookmark Filter */}
        <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="w-full sm:max-w-md">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cari nama tense, kode (T-01), atau rumus..."
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowBookmarkedOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${showBookmarkedOnly
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                  : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
            >
              <BookmarkCheck className="w-3.5 h-3.5" />
              <span>Bookmarked</span>
            </button>
            <span className="text-xs text-[#64748B] font-mono">
              {filteredTenses.length} Tense ditampilkan
            </span>
          </div>
        </div>
      </div>

      {/* Tense Cards Grid: Clean 2x2 layout per timeframe */}
      {filteredTenses.length === 0 ? (
        <EmptyState
          title="Tense Tidak Ditemukan"
          description="Tidak ada tense yang cocok dengan kriteria pencarian Anda. Coba ubah kata kunci atau kelompok waktu."
          actionLabel="Tampilkan Semua Tenses"
          onAction={() => {
            setSelectedGroup('All');
            setSelectedLevel('All');
            setSearchQuery('');
            setShowBookmarkedOnly(false);
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredTenses.map((tense) => (
            <TenseCard
              key={tense.id}
              tense={tense}
              isSelected={false}
              onSelect={handleSelectTense}
            />
          ))}
        </div>
      )}
    </div>
  );
}
