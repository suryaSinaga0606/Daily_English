import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Badge from '../common/Badge';
import { getLevelBadgeTone } from '../../utils/formatters';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

const GROUP_BADGE_TONE = {
  Present: 'emerald',
  Past: 'indigo',
  Future: 'amber',
  'Past Future': 'rose',
};

export default function TenseCard({ tense, isSelected, onSelect }) {
  const { cardHover } = useReducedMotionSafe();
  const groupTone = GROUP_BADGE_TONE[tense.group] || 'slate';
  const levelTone = getLevelBadgeTone(tense.level);

  return (
    <motion.article
      whileHover={cardHover}
      onClick={() => onSelect(tense)}
      className={`group bg-white border rounded-2xl p-5 flex flex-col justify-between transition-all cursor-pointer shadow-2xs ${
        isSelected
          ? 'border-[#4F46E5] ring-2 ring-[#4F46E5]/15 bg-[#FAF9F5]/40'
          : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[11px] font-bold text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 rounded-md">
              {tense.code}
            </span>
            <Badge tone={groupTone}>{tense.group}</Badge>
          </div>
          <Badge tone={levelTone} size="xs" mono>
            {tense.level}
          </Badge>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors mb-1.5">
          {tense.name}
        </h3>

        <p className="text-xs text-[#475569] leading-relaxed mb-4 line-clamp-2">
          {tense.summary}
        </p>

        <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] mb-3">
          <span className="block text-[10px] font-mono uppercase tracking-wider text-[#475569] mb-0.5">
            Affirmative Formula
          </span>
          <code className="font-mono text-xs font-semibold text-[#4F46E5]">
            {tense.formulas.affirmative}
          </code>
        </div>
      </div>

      <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
        <span className="text-[#475569] font-mono text-[11px]">
          Aspect: {tense.aspect}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#0F172A] group-hover:text-[#4F46E5]">
          <span>Inspect</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </motion.article>
  );
}
