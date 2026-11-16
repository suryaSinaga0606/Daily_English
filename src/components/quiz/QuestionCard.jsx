import React from 'react';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight, Volume2, RotateCw, MessagesSquare } from 'lucide-react';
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

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
      {/* Header Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge tone="indigo">
            {question.category || question.skill || question.pillar || 'Practice'}
          </Badge>
          {(question.cefr || question.cefrTarget) && (
            <Badge tone="slate" mono>
              CEFR {question.cefr || question.cefrTarget}
            </Badge>
          )}
          {question.type && (
            <Badge tone="emerald" size="xs" mono>
              {question.type}
            </Badge>
          )}
        </div>

        {question.word && (
          <button
            type="button"
            onClick={() => onSpeak && onSpeak(question.word)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E2E8F0] text-xs font-mono text-[#4F46E5] hover:bg-[#F8FAFC] cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>
              {question.word} {question.phonetic}
            </span>
          </button>
        )}
      </div>

      {/* Optional Dialogue Excerpt (for Dialogue Comprehension) */}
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

      {/* Prompt */}
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] leading-relaxed">
          {question.prompt}
        </h3>
      </div>

      {/* Answer Input Area: Fill-in-the-Blank OR Multiple Choice */}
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
            className={`w-full px-4 py-3.5 rounded-xl border text-sm font-mono transition-all focus:outline-none ${
              !isSubmitted
                ? 'bg-[#FAF9F5] border-[#E2E8F0] focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15'
                : isCorrect
                ? 'bg-[#10B981]/10 border-[#10B981] text-[#065F46] font-semibold'
                : 'bg-[#F43F5E]/10 border-[#F43F5E] text-[#9F1239]'
            }`}
          />
          {isSubmitted && !isCorrect && (
            <p className="text-xs font-mono text-[#047857]">
              Jawaban yang tepat: <strong>{question.acceptedAnswers?.join(' / ')}</strong>
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {question.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const isRightOption = opt.id === question.correctOptionId;

            let optionStyle =
              'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#FAF9F5]';

            if (!isSubmitted && isSelected) {
              optionStyle =
                'bg-[#4F46E5]/8 border-[#4F46E5] text-[#0F172A] ring-2 ring-[#4F46E5]/15';
            } else if (isSubmitted) {
              if (isRightOption) {
                optionStyle =
                  'bg-[#10B981]/10 border-[#10B981] text-[#065F46] font-semibold';
              } else if (isSelected && !isRightOption) {
                optionStyle =
                  'bg-[#F43F5E]/10 border-[#F43F5E] text-[#9F1239]';
              } else {
                optionStyle = 'bg-[#FAF9F5] border-[#E2E8F0] text-[#475569] opacity-75';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isSubmitted}
                onClick={() => onSelectOption(opt.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-4 cursor-pointer disabled:cursor-default ${optionStyle}`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center border shrink-0 uppercase ${
                      isSelected
                        ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                        : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0]'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="text-sm leading-snug">{opt.text}</span>
                </div>

                {isSubmitted && isRightOption && (
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                )}
                {isSubmitted && isSelected && !isRightOption && (
                  <XCircle className="w-5 h-5 text-[#F43F5E] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Feedback Banner */}
      {isSubmitted && (
        <div
          className={`p-5 rounded-2xl border ${
            isCorrect
              ? 'bg-[#10B981]/8 border-[#10B981]/30'
              : 'bg-[#F59E0B]/10 border-[#F59E0B]/30'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-1.5">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span className="text-[#047857]">Jawaban Benar</span>
              </>
            ) : (
              <>
                <HelpCircle className="w-4 h-4 text-[#B45309]" />
                <span className="text-[#B45309]">Penjelasan Jawaban</span>
              </>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#0F172A] leading-relaxed">
            {question.explanation}
          </p>
        </div>
      )}

      {/* Action Footer */}
      <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
        <span className="text-xs text-[#475569]">
          {!isSubmitted
            ? isFillBlank
              ? 'Ketik jawaban Anda lalu klik Periksa Jawaban.'
              : 'Pilih satu jawaban di atas lalu klik Periksa Jawaban.'
            : 'Tinjau penjelasan sebelum melanjutkan.'}
        </span>

        {!isSubmitted ? (
          <Button variant="primary" disabled={!canSubmit} onClick={onSubmit}>
            Periksa Jawaban
          </Button>
        ) : (
          <Button variant="secondary" icon={ArrowRight} onClick={onNext}>
            {isLastQuestion ? 'Lihat Ringkasan Skor' : 'Soal Berikutnya'}
          </Button>
        )}
      </div>
    </div>
  );
}
