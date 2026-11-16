import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowUpRight, Terminal } from 'lucide-react';
import Badge from '../common/Badge';
import { getLevelBadgeTone } from '../../utils/formatters';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

export default function GrammarTopicCard({ topic, onSelect, isSelected }) {
  const { cardHover } = useReducedMotionSafe();
  const levelTone = getLevelBadgeTone(topic.level);

  return (
    <motion.article
      whileHover={cardHover}
      onClick={() => onSelect(topic)}
      className={`group bg-white border rounded-2xl p-6 flex flex-col justify-between transition-all cursor-pointer shadow-2xs ${
        isSelected
          ? 'border-[#4F46E5] ring-2 ring-[#4F46E5]/12'
          : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <Badge tone="indigo">{topic.category}</Badge>
          <div className="flex items-center gap-1.5">
            <Badge tone={levelTone} mono>
              {topic.cefr}
            </Badge>
            <Badge tone="slate">{topic.level}</Badge>
          </div>
        </div>

        <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors mb-2">
          {topic.title}
        </h3>

        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
          {topic.summary}
        </p>

        <div className="p-3 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0] font-mono text-[11px] text-[#0F172A] flex items-start gap-2 mb-4">
          <Terminal className="w-3.5 h-3.5 text-[#4F46E5] shrink-0 mt-0.5" />
          <span className="line-clamp-2">{topic.formula}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1 text-[#475569]">
          <Clock className="w-3.5 h-3.5" />
          {topic.readingTime}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#4F46E5]">
          Inspect Blueprint
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}
