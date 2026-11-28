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
      className={`group bg-white border rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all cursor-pointer shadow-2xs ${
        isSelected
          ? 'border-[#4F46E5] ring-2 ring-[#4F46E5]/15 bg-[#FAF9F5]/40'
          : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
      }`}
    >
      <div>
        {/* Maximum 2 metadata badges on surface */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge tone={groupTone}>{tense.group}</Badge>
          <Badge tone={levelTone} size="xs" mono>
            {tense.level}
          </Badge>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors mb-1.5 leading-snug">
          {tense.name}
        </h3>

        <p className="text-xs text-[#475569] leading-relaxed mb-4 line-clamp-2">
          {tense.summary}
        </p>

        {tense.formulas?.affirmative && (
          <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] mb-3">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#64748B] mb-0.5">
              Affirmative
            </span>
            <code className="font-mono text-xs font-semibold text-[#4F46E5] block truncate">
              {tense.formulas.affirmative}
            </code>
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
        <span className="text-[#64748B] font-mono text-[11px]">
          {tense.code} · {tense.aspect}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#0F172A] group-hover:text-[#4F46E5]">
          <span>Pelajari</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}
