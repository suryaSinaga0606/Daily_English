import React, { useState, useEffect, useMemo } from 'react';
import { RotateCcw, CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function SentenceBuilderView({
  item,
  onCompleteQuestion,
  isLastQuestion,
}) {
  // Deterministic shuffle based on item id so tokens start scrambled
  const scrambledPool = useMemo(() => {
    if (!item) return [];
    return item.tokens
      .map((word, index) => ({ id: `${item.id}-tok-${index}`, word }))
      .sort((a, b) => a.word.localeCompare(b.word));
  }, [item]);

  const [selectedTokens, setSelectedTokens] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setSelectedTokens([]);
    setIsSubmitted(false);
  }, [item]);

  if (!item) return null;

  const availableTokens = scrambledPool.filter(
    (tok) => !selectedTokens.some((sel) => sel.id === tok.id)
  );

  const builtSentence = selectedTokens.map((t) => t.word).join(' ');
  const targetSentence = item.tokens.join(' ');
  const isCorrect = builtSentence === targetSentence;

  const handleSelectToken = (tok) => {
    if (isSubmitted) return;
    setSelectedTokens((prev) => [...prev, tok]);
  };

  const handleRemoveToken = (tok) => {
    if (isSubmitted) return;
    setSelectedTokens((prev) => prev.filter((t) => t.id !== tok.id));
  };

  const handleReset = () => {
    if (isSubmitted) return;
    setSelectedTokens([]);
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge tone="emerald">Sentence Builder</Badge>
          <Badge tone="indigo">{item.category}</Badge>
          <Badge tone="slate" mono>
            CEFR {item.cefr}
          </Badge>
        </div>

        {!isSubmitted && selectedTokens.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Tokens</span>
          </button>
        )}
      </div>

      {/* Prompt / Translation Target */}
      <div>
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#475569] block mb-1">
          Translate & Assemble into English:
        </span>
        <h3 className="text-lg font-bold text-[#0F172A]">
          “{item.translationHint}”
        </h3>
      </div>

      {/* Assembled Sentence Drop Zone */}
      <div className="min-h-[84px] p-4 rounded-2xl bg-[#FAF9F5] border-2 border-dashed border-[#CBD5E1] flex flex-wrap items-center gap-2">
        {selectedTokens.length === 0 ? (
          <span className="text-xs text-[#475569] select-none">
            Click word tokens below in syntactic order to construct the sentence...
          </span>
        ) : (
          selectedTokens.map((tok) => (
            <button
              key={tok.id}
              type="button"
              disabled={isSubmitted}
              onClick={() => handleRemoveToken(tok)}
              className="px-3.5 py-2 rounded-xl bg-[#0F172A] text-white font-mono text-xs font-medium shadow-2xs hover:bg-[#1E293B] transition-colors cursor-pointer disabled:cursor-default"
            >
              {tok.word}
            </button>
          ))
        )}
      </div>

      {/* Word Bank Pool */}
      <div>
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#475569] block mb-2.5">
          Available Lexical Tokens ({availableTokens.length} remaining)
        </span>
        <div className="flex flex-wrap gap-2">
          {availableTokens.map((tok) => (
            <button
              key={tok.id}
              type="button"
              disabled={isSubmitted}
              onClick={() => handleSelectToken(tok)}
              className="px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#4F46E5] text-[#0F172A] font-mono text-xs font-medium shadow-2xs transition-all cursor-pointer"
            >
              {tok.word}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Area */}
      {isSubmitted && (
        <div
          className={`p-5 rounded-2xl border space-y-2 ${
            isCorrect
              ? 'bg-[#10B981]/8 border-[#10B981]/30'
              : 'bg-[#F59E0B]/10 border-[#F59E0B]/30'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span className="text-[#047857]">Syntactically Accurate!</span>
              </>
            ) : (
              <>
                <HelpCircle className="w-4 h-4 text-[#B45309]" />
                <span className="text-[#B45309]">Target Clause Order</span>
              </>
            )}
          </div>
          {!isCorrect && (
            <p className="text-sm font-mono font-semibold text-[#0F172A]">
              “{targetSentence}”
            </p>
          )}
          <p className="text-xs text-[#475569] leading-relaxed">
            {item.explanation}
          </p>
        </div>
      )}

      {/* Footer Actions */}
      <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
        <span className="text-xs text-[#475569]">
          Click any placed word to return it to the pool.
        </span>

        {!isSubmitted ? (
          <Button
            variant="primary"
            disabled={selectedTokens.length !== item.tokens.length}
            onClick={() => setIsSubmitted(true)}
          >
            Check Sentence
          </Button>
        ) : (
          <Button
            variant="secondary"
            icon={ArrowRight}
            onClick={() => onCompleteQuestion(isCorrect)}
          >
            {isLastQuestion ? 'Finish & View Score' : 'Next Sentence'}
          </Button>
        )}
      </div>
    </div>
  );
}
