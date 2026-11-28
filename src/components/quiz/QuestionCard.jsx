import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  Volume2,
  RotateCw,
  MessagesSquare,
  Flame,
  Clock,
  Zap,
  Sparkles,
} from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function QuestionCard({
  question,
  selectedOptionId,
  fillBlankText = '',
  isSubmitted,
  onSelectOption,
  onChangeFillBlank,
  onSubmit,
  onNext,
  isLastQuestion,
  onSpeak,
  onRepeat,
  onSpeakSequence,
  // Quizizz-style arena enhancements
  streakCount = 0,
  timeLeft = null,
  timeTotal = 30,
  isChallengeMode = false,
  onToggleMode = null,
  questionNumber = null,
  totalQuestions = null,
}) {
  if (!question) return null;

  const hasDialogueExcerpt =
    Array.isArray(question.dialogueExcerpt) && question.dialogueExcerpt.length > 0;

  const isFillBlank = question.type === 'fill-blank';
  const normalizedInput = fillBlankText.trim().toLowerCase();
  const isCorrect = isFillBlank
    ? (question.acceptedAnswers || []).some((ans) => ans.toLowerCase() === normalizedInput)
    : selectedOptionId === question.correctOptionId;

  const canSubmit = isFillBlank ? normalizedInput.length > 0 : Boolean(selectedOptionId);

  const timerRatio = timeLeft !== null && timeTotal > 0 ? (timeLeft / timeTotal) * 100 : 100;
  const isTimeCritical = timeLeft !== null && timeLeft <= 5;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-xs space-y-6 overflow-hidden relative">
      {/* Quiz Arena Dynamic Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
        {/* Left: Question Counter & Category */}
        <div className="flex items-center gap-2">
          {questionNumber !== null && totalQuestions !== null && (
            <span className="font-mono text-xs font-bold text-[#0F172A] bg-[#F1F5F9] px-2.5 py-1 rounded-lg">
              Soal {questionNumber} / {totalQuestions}
            </span>
          )}
          <Badge tone="indigo" size="xs">
            {question.category || question.skill || question.pillar || 'Practice'}
          </Badge>
          {(question.cefr || question.cefrTarget) && (
            <Badge tone="slate" mono size="xs">
              CEFR {question.cefr || question.cefrTarget}
            </Badge>
          )}
        </div>

        {/* Center: Dynamic Streak Indicator */}
        <div className="flex items-center gap-2">
          <AnimatePresence>
            {streakCount >= 2 && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white text-xs font-bold shadow-xs"
              >
                <Flame className="w-3.5 h-3.5 animate-pulse" />
                <span>{streakCount}x Beruntun!</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Right: Challenge Timer or Relaxed Mode Pill */}
          {isChallengeMode ? (
            <div
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-bold border transition-colors ${
                isTimeCritical
                  ? 'bg-rose-50 text-rose-600 border-rose-300 animate-pulse'
                  : 'bg-[#FAF9F5] text-[#0F172A] border-[#E2E8F0]'
              }`}
            >
              <Clock className={`w-3.5 h-3.5 ${isTimeCritical ? 'text-rose-600' : 'text-[#4F46E5]'}`} />
              <span>{timeLeft}s</span>
            </div>
          ) : (
            onToggleMode && (
              <button
                type="button"
                onClick={onToggleMode}
                title="Beralih ke Mode Tantangan Berwaktu"
                className="text-[11px] font-medium text-[#64748B] hover:text-[#4F46E5] px-2 py-0.5 rounded border border-[#E2E8F0] hover:border-[#4F46E5]/40 transition-colors cursor-pointer"
              >
                Mode Santai ⚡
              </button>
            )
          )}
        </div>
      </div>

      {/* Challenge Countdown Visual Depletion Bar */}
      {isChallengeMode && !isSubmitted && (
        <div className="w-full h-1.5 bg-[#F1F5F9] rounded-full overflow-hidden -mt-4">
          <motion.div
            className={`h-full rounded-full transition-all duration-300 ${
              isTimeCritical ? 'bg-rose-500' : 'bg-[#4F46E5]'
            }`}
            style={{ width: `${timerRatio}%` }}
          />
        </div>
      )}

      {/* Dialogue Excerpt (for Dialogue Comprehension) */}
      {hasDialogueExcerpt && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
              <MessagesSquare className="w-3.5 h-3.5" />
              Cuplikan Dialog
            </span>
            <div className="flex items-center gap-1.5">
              {onSpeakSequence && (
                <button
                  type="button"
                  onClick={() =>
                    onSpeakSequence(
                      question.dialogueExcerpt.map((line) => line.en),
                      `q-seq-${question.id}`,
                      { forceReplay: true }
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#4F46E5] text-xs font-medium text-[#0F172A] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#4F46E5]" />
                  <span>Putar Dialog</span>
                </button>
              )}
              {(onRepeat || onSpeak) && (
                <button
                  type="button"
                  onClick={() => {
                    const combined = question.dialogueExcerpt
                      .map((l) => l.en)
                      .join(' ');
                    if (onRepeat) onRepeat(combined);
                    else if (onSpeak) onSpeak(combined);
                  }}
                  aria-label="Ulangi audio dialog"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#4F46E5] text-xs font-medium text-[#475569] cursor-pointer"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Ulangi</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2">
            {question.dialogueExcerpt.map((line, idx) => (
              <div key={idx} className="text-xs sm:text-sm space-y-0.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[#0F172A]">
                    <strong className="text-[#4F46E5] mr-1.5">{line.speaker}:</strong>
                    {line.en}
                  </p>
                  {(onRepeat || onSpeak) && (
                    <button
                      type="button"
                      onClick={() => (onRepeat ? onRepeat(line.en) : onSpeak(line.en))}
                      aria-label={`Putar baris ${line.speaker}`}
                      className="p-1 rounded-md text-[#475569] hover:text-[#4F46E5] shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                {line.id && <p className="text-xs text-[#475569]">{line.id}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Question Prompt */}
      <div className="py-2 text-center sm:text-left">
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-relaxed tracking-tight">
          {question.prompt}
        </h3>
        {question.word && (
          <div className="mt-2.5 inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSpeak && onSpeak(question.word)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E2E8F0] text-xs font-mono text-[#4F46E5] hover:bg-[#F8FAFC] cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{question.word} {question.phonetic}</span>
            </button>
          </div>
        )}
      </div>

      {/* Answer Options: Quizizz-Style Tactile Buttons */}
      {isFillBlank ? (
        <div className="space-y-2">
          <input
            type="text"
            value={fillBlankText}
            disabled={isSubmitted}
            onChange={(e) => onChangeFillBlank && onChangeFillBlank(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !isSubmitted && canSubmit) {
                onSubmit();
              }
            }}
            placeholder={question.placeholder || 'Ketik jawaban Anda di sini...'}
            className={`w-full px-5 py-4 rounded-2xl border text-base font-mono transition-all focus:outline-none ${
              !isSubmitted
                ? 'bg-[#FAF9F5] border-[#E2E8F0] focus:border-[#4F46E5] focus:ring-4 focus:ring-[#4F46E5]/15'
                : isCorrect
                ? 'bg-[#10B981]/10 border-[#10B981] text-[#065F46] font-bold ring-4 ring-[#10B981]/15'
                : 'bg-rose-50 border-rose-400 text-rose-900 ring-4 ring-rose-200'
            }`}
          />
          {isSubmitted && !isCorrect && (
            <p className="text-xs font-mono text-[#047857] pt-1">
              Jawaban yang tepat: <strong>{question.acceptedAnswers?.join(' / ')}</strong>
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {question.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const isRightOption = opt.id === question.correctOptionId;

            let cardStateClasses =
              'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]';

            if (!isSubmitted && isSelected) {
              cardStateClasses =
                'bg-[#4F46E5]/10 border-[#4F46E5] text-[#0F172A] ring-2 ring-[#4F46E5]/20 shadow-xs font-semibold';
            } else if (isSubmitted) {
              if (isRightOption) {
                cardStateClasses =
                  'bg-[#10B981]/15 border-[#10B981] text-[#065F46] ring-2 ring-[#10B981]/30 font-bold';
              } else if (isSelected && !isRightOption) {
                cardStateClasses =
                  'bg-rose-50 border-rose-400 text-rose-900 ring-2 ring-rose-200';
              } else {
                cardStateClasses =
                  'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8] opacity-60';
              }
            }

            return (
              <motion.button
                key={opt.id}
                type="button"
                disabled={isSubmitted}
                onClick={() => onSelectOption(opt.id)}
                whileHover={!isSubmitted ? { scale: 1.01 } : {}}
                whileTap={!isSubmitted ? { scale: 0.99 } : {}}
                animate={
                  isSubmitted && isSelected && !isRightOption
                    ? { x: [-3, 3, -3, 3, 0] }
                    : isSubmitted && isRightOption
                    ? { scale: [1, 1.02, 1] }
                    : {}
                }
                transition={{ duration: 0.25 }}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-center justify-between gap-3.5 cursor-pointer disabled:cursor-default ${cardStateClasses}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-xl font-mono text-xs font-bold flex items-center justify-center border shrink-0 uppercase transition-colors ${
                      isSelected
                        ? isSubmitted && !isRightOption
                          ? 'bg-rose-500 text-white border-rose-500'
                          : 'bg-[#4F46E5] text-white border-[#4F46E5]'
                        : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0]'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="text-sm sm:text-base leading-snug break-words">
                    {opt.text}
                  </span>
                </div>

                {isSubmitted && isRightOption && (
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                )}
                {isSubmitted && isSelected && !isRightOption && (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Instant Explanation Banner */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`p-5 rounded-2xl border ${
              isCorrect
                ? 'bg-[#10B981]/10 border-[#10B981]/30'
                : 'bg-amber-50 border-amber-300'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-1.5">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <span className="text-[#047857]">Jawaban Benar! +XP Berhasil Diperoleh</span>
                </>
              ) : (
                <>
                  <HelpCircle className="w-4 h-4 text-amber-700" />
                  <span className="text-amber-800">Pembahasan & Penjelasan</span>
                </>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#0F172A] leading-relaxed">
              {question.explanation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Footer */}
      <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[#64748B]">
          {!isSubmitted
            ? isFillBlank
              ? 'Ketik jawaban lalu klik Periksa.'
              : 'Pilih salah satu jawaban lalu klik Periksa Jawaban.'
            : 'Tinjau pembahasan sebelum lanjut ke soal berikutnya.'}
        </span>

        {!isSubmitted ? (
          <Button
            variant="primary"
            size="lg"
            disabled={!canSubmit}
            onClick={onSubmit}
          >
            Periksa Jawaban
          </Button>
        ) : (
          <Button
            variant="secondary"
            size="lg"
            icon={ArrowRight}
            iconPosition="right"
            onClick={onNext}
          >
            {isLastQuestion ? 'Lihat Hasil Akhir 🏆' : 'Soal Berikutnya'}
          </Button>
        )}
      </div>
    </div>
  );
}
