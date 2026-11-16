import React, { useState, useEffect } from 'react';
import {
  Volume2,
  Languages,
  Sparkles,
  Globe,
  MapPin,
  Users,
  Square,
  CheckCircle2,
  XCircle,
  Target,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react';
import Modal from '../common/Modal';
import Badge from '../common/Badge';
import Button from '../common/Button';
import AudioControlBar from '../common/AudioControlBar';
import { getLevelBadgeTone } from '../../utils/formatters';
import { useLearningStorage } from '../../context/LearningStorageContext';

export default function ConversationDetailModal({
  scenario,
  isOpen,
  onClose,
  speech,
}) {
  const [showTranslation, setShowTranslation] = useState(true);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedQuestions, setCheckedQuestions] = useState({});
  const { state, completeLesson, toggleBookmarkLesson } = useLearningStorage();

  useEffect(() => {
    setSelectedAnswers({});
    setCheckedQuestions({});
  }, [scenario?.id]);

  if (!scenario) return null;

  const isCompleted = state.completedLessons.includes(scenario.id);
  const isBookmarked = state.bookmarkedLessons.includes(scenario.id);

  const {
    speak,
    speakSequence,
    stop,
    speakingText,
    activeLineIndex,
    accent,
    setAccent,
    rate,
    setRate,
    isSupported,
    audioStatusMessage,
  } = speech;

  const levelTone = getLevelBadgeTone(scenario.level);
  const sequenceKey = `seq-${scenario.id}`;
  const isPlayingAll = speakingText === sequenceKey;

  const handleSelectAnswer = (qId, optId) => {
    if (checkedQuestions[qId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optId }));
  };

  const handleCheckAnswer = (qId) => {
    if (!selectedAnswers[qId]) return;
    setCheckedQuestions((prev) => ({ ...prev, [qId]: true }));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        stop();
        onClose();
      }}
      title={scenario.title}
      subtitle={scenario.summary}
      maxWidth="max-w-3xl"
      badge={
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="indigo">{scenario.situation}</Badge>
          <Badge tone={levelTone} mono>
            CEFR {scenario.cefr || scenario.level}
          </Badge>
        </div>
      }
    >
      {/* Communication Goal & Persistent Completion/Bookmark */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#10B981]/8 border border-[#10B981]/25 text-xs text-[#065F46]">
        <div className="flex items-start gap-2.5">
          <Target className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
          <span>
            <strong>Tujuan Komunikasi:</strong> {scenario.communicationGoal}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => completeLesson(scenario.id, 'conversation')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-colors cursor-pointer ${isCompleted
                ? 'bg-[#10B981] text-white'
                : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
              }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isCompleted ? 'Completed' : 'Complete (+15 XP)'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleBookmarkLesson(scenario.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border font-medium transition-colors cursor-pointer ${isBookmarked
                ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                : 'bg-white text-[#475569] border-[#E2E8F0]'
              }`}
          >
            {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Speakers & Audio / Translation Control Bar */}
      <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-[#0F172A]">
              <Users className="w-4 h-4 text-[#4F46E5]" />
              {scenario.speakers.map((sp) => (
                <span
                  key={sp.id}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-xs"
                >
                  <strong className="text-[#0F172A]">{sp.name}</strong>
                  <span className="text-[#475569]">({sp.role})</span>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#475569]">
              <MapPin className="w-3.5 h-3.5" />
              <span>{scenario.setting}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowTranslation((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${showTranslation
                ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/25'
                : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{showTranslation ? 'Sembunyikan Arti' : 'Tampilkan Arti'}</span>
            </button>

            <Button
              variant={isPlayingAll ? 'secondary' : 'primary'}
              size="sm"
              icon={isPlayingAll ? Square : Volume2}
              iconPosition="left"
              onClick={() => {
                if (isPlayingAll) {
                  stop();
                } else {
                  speakSequence(
                    scenario.dialogue.map((d) => d.en),
                    sequenceKey
                  );
                }
              }}
            >
              {isPlayingAll ? 'Stop Dialog' : 'Putar Semua'}
            </Button>
          </div>
        </div>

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

      {/* Two-Speaker Dialogue Transcript with Active Speaker Highlight */}
      <div className="space-y-3">
        {scenario.dialogue.map((line, index) => {
          const isFirstSpeaker = line.speaker === scenario.speakers[0]?.name;
          const isSpeakingLine =
            speakingText === line.en || (isPlayingAll && activeLineIndex === index);

          return (
            <div
              key={index}
              className={`p-4 rounded-2xl border transition-all ${isSpeakingLine
                ? 'bg-[#4F46E5]/8 border-[#4F46E5] ring-2 ring-[#4F46E5]/15'
                : isFirstSpeaker
                  ? 'bg-white border-[#E2E8F0] mr-0 sm:mr-8'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] ml-0 sm:ml-8'
                }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full text-[10px] font-mono font-bold flex items-center justify-center text-white ${isFirstSpeaker ? 'bg-[#0F172A]' : 'bg-[#4F46E5]'
                      }`}
                  >
                    {line.speaker.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="text-xs font-bold text-[#0F172A]">
                    {line.speaker}
                  </span>
                  {isSpeakingLine && (
                    <span className="text-[10px] font-mono font-semibold text-[#4F46E5] bg-white px-2 py-0.5 rounded-full border border-[#4F46E5]/20">
                      Speaking...
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => speak(line.en)}
                  aria-label={`Listen to ${line.speaker}'s line`}
                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${isSpeakingLine
                    ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                    }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-sm text-[#0F172A] font-medium leading-relaxed">
                {line.en}
              </p>

              {showTranslation && (
                <p className="text-xs text-[#475569] mt-1.5 pt-1.5 border-t border-[#E2E8F0]/70">
                  {line.id}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Key Vocabulary Chips */}
      {scenario.keyVocabulary && scenario.keyVocabulary.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#0F172A]">Kosakata Penting:</span>
          {scenario.keyVocabulary.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => speak(word)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF9F5] border border-[#E2E8F0] hover:border-[#4F46E5] text-xs font-mono text-[#0F172A] cursor-pointer transition-colors"
            >
              <Volume2 className="w-3 h-3 text-[#4F46E5]" />
              <span>{word}</span>
            </button>
          ))}
        </div>
      )}

      {/* Key Expressions & Cultural Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4F46E5] mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Useful Expressions</span>
          </div>
          <div className="space-y-3">
            {scenario.keyExpressions.map((exp, idx) => (
              <div key={idx} className="text-xs">
                <span className="font-mono font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] px-2 py-0.5 rounded-md inline-block mb-1">
                  “{exp.phrase}”
                </span>
                <p className="text-[#475569] leading-relaxed">{exp.meaning}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#047857] mb-3">
            <Globe className="w-4 h-4 text-[#10B981]" />
            <span>Cultural Notes</span>
          </div>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {scenario.culturalNotes}
          </p>
        </div>
      </div>

      {/* Comprehension Quiz */}
      {scenario.comprehensionQuiz && scenario.comprehensionQuiz.length > 0 && (
        <div className="pt-2 border-t border-[#E2E8F0] space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
            Latihan Pemahaman Dialog
          </h4>
          {scenario.comprehensionQuiz.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isChecked = Boolean(checkedQuestions[q.id]);
            const isCorrect = chosen === q.correctOptionId;

            return (
              <div
                key={q.id}
                className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-2.5"
              >
                <p className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                  {qIdx + 1}. {q.prompt}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt) => {
                    const isSelected = chosen === opt.id;
                    const isRight = opt.id === q.correctOptionId;
                    let style = 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#4F46E5]';
                    if (!isChecked && isSelected) style = 'bg-[#4F46E5]/10 border-[#4F46E5] font-semibold';
                    else if (isChecked) {
                      if (isRight) style = 'bg-[#10B981]/12 border-[#10B981] text-[#065F46] font-semibold';
                      else if (isSelected) style = 'bg-[#F43F5E]/10 border-[#F43F5E] text-[#9F1239]';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isChecked}
                        onClick={() => handleSelectAnswer(q.id, opt.id)}
                        className={`w-full text-left px-3.5 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${style}`}
                      >
                        <span>
                          <strong className="font-mono uppercase mr-1.5">{opt.id}.</strong>
                          {opt.text}
                        </span>
                        {isChecked && isRight && <CheckCircle2 className="w-4 h-4 text-[#10B981]" />}
                        {isChecked && isSelected && !isRight && <XCircle className="w-4 h-4 text-[#F43F5E]" />}
                      </button>
                    );
                  })}
                </div>
                {!isChecked ? (
                  <button
                    type="button"
                    disabled={!chosen}
                    onClick={() => handleCheckAnswer(q.id)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs font-medium disabled:opacity-40 cursor-pointer"
                  >
                    Periksa Jawaban
                  </button>
                ) : (
                  <p className="text-xs text-[#475569]">
                    <strong className={isCorrect ? 'text-[#047857]' : 'text-[#B45309]'}>
                      {isCorrect ? 'Benar!' : 'Kurang tepat.'}
                    </strong>{' '}
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
