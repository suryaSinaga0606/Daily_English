import React, { useState, useMemo } from 'react';
import { MessagesSquare, BookmarkCheck } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import SearchInput from '../components/common/SearchInput';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';
import AudioControlBar from '../components/common/AudioControlBar';
import ConversationCard from '../components/cards/ConversationCard';
import ConversationDetailModal from '../components/learning/ConversationDetailModal';
import { CONVERSATION_SITUATIONS } from '../utils/constants';
import { CONVERSATIONS_BANK } from '../data/conversations';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLearningStorage } from '../context/LearningStorageContext';

export default function ConversationPage() {
  const [selectedSituation, setSelectedSituation] = useState('All Situations');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeScenario, setActiveScenario] = useState(null);
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);

  const speech = useSpeechSynthesis();
  const { state } = useLearningStorage();

  const filteredScenarios = useMemo(() => {
    return CONVERSATIONS_BANK.filter((sc) => {
      const matchesSituation =
        selectedSituation === 'All Situations' ||
        sc.situation === selectedSituation;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        sc.title.toLowerCase().includes(q) ||
        sc.situation.toLowerCase().includes(q) ||
        sc.summary.toLowerCase().includes(q) ||
        sc.setting.toLowerCase().includes(q);

      const matchesBookmark =
        !showBookmarkedOnly || state.bookmarkedLessons.includes(sc.id);

      return matchesSituation && matchesBookmark && matchesSearch;
    });
  }, [selectedSituation, searchQuery, showBookmarkedOnly, state.bookmarkedLessons]);

  return (
    <div>
      <PageHeader
        eyebrow="Pragmatic Fluency"
        title="Situational"
        editorialAccent="Conversations"
        badge={`${CONVERSATIONS_BANK.length} Complete Dialogues`}
        description="Latih percakapan alami dalam 20 situasi kehidupan nyata. Klik skenario mana saja untuk membuka pemutar dialog interaktif dengan penyorotan pembicara aktif, audio US/UK, terjemahan, catatan budaya, dan kuis pemahaman."
        actions={
          <AudioControlBar
            accent={speech.accent}
            onChangeAccent={speech.setAccent}
            rate={speech.rate}
            onChangeRate={speech.setRate}
            isSupported={speech.isSupported}
            audioStatusMessage={speech.audioStatusMessage}
          />
        }
      />

      {/* Filter & Search Bar */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 mb-8 space-y-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-md flex-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-2">
              Cari Skenario Percakapan
            </label>
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cari situasi, lokasi, atau topik dialog..."
            />
          </div>

          <button
            type="button"
            onClick={() => setShowBookmarkedOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer self-start sm:self-end ${
              showBookmarkedOnly
                ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>Bookmarked Only</span>
          </button>
        </div>

        <div className="pt-4 border-t border-[#E2E8F0]">
          <FilterBar
            label="Filter 20 Situasi Percakapan"
            options={CONVERSATION_SITUATIONS}
            activeValue={selectedSituation}
            onSelect={setSelectedSituation}
          />
        </div>
      </div>

      {/* Scenarios Grid */}
      {filteredScenarios.length === 0 ? (
        <EmptyState
          title="Tidak ada skenario percakapan yang cocok"
          description="Coba hapus kata kunci pencarian atau pilih 'All Situations'."
          onReset={() => {
            setSelectedSituation('All Situations');
            setSearchQuery('');
          }}
        />
      ) : (
        <>
          <div className="flex items-center justify-between text-xs text-[#475569] mb-4 px-1">
            <span className="inline-flex items-center gap-1.5">
              <MessagesSquare className="w-3.5 h-3.5 text-[#4F46E5]" />
              Menampilkan <strong className="text-[#0F172A]">{filteredScenarios.length}</strong>{' '}
              skenario percakapan lengkap
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredScenarios.map((scenario) => (
              <ConversationCard
                key={scenario.id}
                scenario={scenario}
                onSelect={(sc) => setActiveScenario(sc)}
              />
            ))}
          </div>
        </>
      )}

      {/* Detail Modal */}
      <ConversationDetailModal
        scenario={activeScenario}
        isOpen={Boolean(activeScenario)}
        onClose={() => setActiveScenario(null)}
        speech={speech}
      />
    </div>
  );
}
