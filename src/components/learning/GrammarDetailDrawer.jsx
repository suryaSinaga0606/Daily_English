import React, { useState, useEffect } from 'react';
import {
  Terminal,
  CheckCircle2,
  AlertTriangle,
  Volume2,
  BookOpen,
  Target,
  Info,
  XCircle,
  Bookmark,
  BookmarkCheck,
  PlayCircle,
} from 'lucide-react';
import Modal from '../common/Modal';
import Badge from '../common/Badge';
import { getLevelBadgeTone } from '../../utils/formatters';
import { useLearningStorage } from '../../context/LearningStorageContext';

export default function GrammarDetailDrawer({
  topic,
  isOpen,
  onClose,
  onSpeak,
  speakingText,
}) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedQuestions, setCheckedQuestions] = useState({});
  const {
    state,
    completeLessonWithMastery,
    markLessonInProgress,
    toggleBookmarkLesson,
  } = useLearningStorage();

  useEffect(() => {
    setSelectedAnswers({});
    setCheckedQuestions({});
  }, [topic?.id]);

  if (!topic) return null;

  const isMastered = state.masteredLessons.includes(topic.id);
  const isCompleted = state.completedLessons.includes(topic.id);
  const isInProgress = state.inProgressLessons.includes(topic.id);
  const isBookmarked = state.bookmarkedLessons.includes(topic.id);
  const lessonType = topic.category === 'Basic English' ? 'basic' : 'grammar';
  const xpReward = lessonType === 'basic' ? 10 : 15;

  const levelTone = getLevelBadgeTone(topic.level);
  const mistakesList = topic.commonMistakes || (topic.commonMistake ? [topic.commonMistake] : []);
  const quizList = topic.quiz || [];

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
      onClose={onClose}
      title={topic.title}
      subtitle={`${topic.category} · Estimasi belajar ${topic.estimatedMinutes || 10} menit`}
      maxWidth="max-w-3xl"
      badge={
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="indigo">{topic.category}</Badge>
          <Badge tone={levelTone} mono>
            CEFR {topic.cefr}
          </Badge>
          {isMastered && <Badge tone="emerald">Mastered</Badge>}
          {!isMastered && isCompleted && <Badge tone="emerald">Completed</Badge>}
          {!isCompleted && isInProgress && <Badge tone="amber">In Progress</Badge>}
        </div>
      }
    >
      {/* Persistent Lesson Action Bar */}
      <div className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const totalQ = quizList.length;
              const correctQ = quizList.filter(
                (q) => selectedAnswers[q.id] === q.correctOptionId
              ).length;
              const scorePercent = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 0;
              completeLessonWithMastery({
                lessonId: topic.id,
                lessonType,
                questionCount: totalQ,
                scorePercent,
              });
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              isCompleted
                ? 'bg-[#10B981]/15 text-[#047857] border border-[#10B981]/30'
                : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              {isMastered
                ? 'Mastered · Review Mode'
                : isCompleted
                ? 'Completed · Review Mode'
                : `Mark as Completed (+${xpReward} XP)`}
            </span>
          </button>

          {!isCompleted && (
            <button
              type="button"
              onClick={() => markLessonInProgress(topic.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                isInProgress
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                  : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>{isInProgress ? 'In Progress' : 'Mark In Progress'}</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleBookmarkLesson(topic.id)}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
            isBookmarked
              ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
              : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
          }`}
        >
          {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
          <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
        </button>
      </div>
      {/* Learning Objectives */}
      {topic.objectives && topic.objectives.length > 0 && (
        <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#047857] mb-2">
            <Target className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Tujuan Pembelajaran</span>
          </div>
          <ul className="space-y-1.5">
            {topic.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#0F172A]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Syntactic Formula Block */}
      {topic.formula && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0F172A] text-[#FAF9F5]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#10B981] uppercase tracking-wider mb-2">
            <Terminal className="w-3.5 h-3.5" />
            <span>Pola & Rumus Struktur</span>
          </div>
          <code className="font-mono text-xs sm:text-sm text-white leading-relaxed block">
            {topic.formula}
          </code>
        </div>
      )}

      {/* Main Indonesian Explanation */}
      <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0]">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4F46E5] mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Penjelasan Materi & Penggunaan Nyata</span>
        </div>
        <p className="text-sm text-[#0F172A] leading-relaxed">
          {topic.explanation || topic.corePrinciple}
        </p>
        {topic.notes && (
          <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex items-start gap-2 text-xs text-[#475569]">
            <Info className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#0F172A]">Catatan Penting:</strong> {topic.notes}
            </span>
          </div>
        )}
      </div>

      {/* Annotated Examples */}
      {topic.examples && topic.examples.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-3">
            Contoh Kalimat & Terjemahan
          </h4>
          <div className="space-y-3">
            {topic.examples.map((ex, idx) => {
              const isSpeaking = speakingText === ex.en;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      “{ex.en}”
                    </p>
                    <button
                      type="button"
                      onClick={() => onSpeak && onSpeak(ex.en)}
                      aria-label="Listen to example sentence"
                      className={`p-1.5 rounded-lg border shrink-0 transition-colors cursor-pointer ${
                        isSpeaking
                          ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                          : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A]'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-[#475569]">{ex.id}</p>
                  {ex.annotation && (
                    <span className="inline-block font-mono text-[11px] text-[#4F46E5] bg-[#4F46E5]/8 px-2.5 py-0.5 rounded-md">
                      {ex.annotation}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Common Mistakes */}
      {mistakesList.length > 0 && (
        <div className="space-y-3">
          {mistakesList.map((m, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#F43F5E]/5 border border-[#F43F5E]/20 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#BE123C]">
                <AlertTriangle className="w-4 h-4" />
                <span>Kesalahan Umum (Common Mistake)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-white border border-[#F43F5E]/25">
                  <span className="font-mono font-bold text-[#BE123C] block mb-1">
                    ✕ Hindari:
                  </span>
                  <span className="text-[#475569]">{m.wrong}</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#10B981]/30">
                  <span className="font-mono font-bold text-[#047857] block mb-1">
                    ✓ Gunakan:
                  </span>
                  <span className="font-medium text-[#0F172A]">{m.right}</span>
                </div>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                <strong className="text-[#0F172A]">Penjelasan:</strong> {m.explanation}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Interactive Mini Quiz */}
      {quizList.length > 0 && (
        <div className="pt-2 border-t border-[#E2E8F0] space-y-4">
          <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
            Latihan Pemahaman ({quizList.length} Soal)
          </h4>

          {quizList.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isChecked = Boolean(checkedQuestions[q.id]);
            const isCorrect = chosen === q.correctOptionId;

            return (
              <div
                key={q.id}
                className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-3"
              >
                <p className="text-sm font-semibold text-[#0F172A]">
                  {qIdx + 1}. {q.prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const isSelected = chosen === opt.id;
                    const isRight = opt.id === q.correctOptionId;

                    let style = 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#4F46E5]';
                    if (!isChecked && isSelected) {
                      style = 'bg-[#4F46E5]/10 border-[#4F46E5] text-[#0F172A] font-semibold';
                    } else if (isChecked) {
                      if (isRight) {
                        style = 'bg-[#10B981]/12 border-[#10B981] text-[#065F46] font-semibold';
                      } else if (isSelected && !isRight) {
                        style = 'bg-[#F43F5E]/10 border-[#F43F5E] text-[#9F1239]';
                      } else {
                        style = 'bg-white/60 border-[#E2E8F0] text-[#475569] opacity-70';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isChecked}
                        onClick={() => handleSelectAnswer(q.id, opt.id)}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${style}`}
                      >
                        <span>
                          <strong className="font-mono uppercase mr-1.5">{opt.id}.</strong>
                          {opt.text}
                        </span>
                        {isChecked && isRight && <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />}
                        {isChecked && isSelected && !isRight && <XCircle className="w-4 h-4 text-[#F43F5E] shrink-0" />}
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
                  <div
                    className={`p-3 rounded-xl text-xs leading-relaxed border ${
                      isCorrect
                        ? 'bg-[#10B981]/10 border-[#10B981]/30 text-[#065F46]'
                        : 'bg-[#F59E0B]/10 border-[#F59E0B]/30 text-[#92400E]'
                    }`}
                  >
                    <strong>{isCorrect ? 'Benar!' : 'Kurang tepat.'}</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
