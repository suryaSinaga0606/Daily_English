import React from 'react';
import { motion } from 'framer-motion';
import { MessagesSquare, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import Badge from '../common/Badge';
import { getLevelBadgeTone } from '../../utils/formatters';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

export default function ConversationCard({ scenario, onSelect }) {
  const { cardHover } = useReducedMotionSafe();
  const levelTone = getLevelBadgeTone(scenario.level);

  return (
    <motion.article
      whileHover={cardHover}
      onClick={() => onSelect(scenario)}
      className="group bg-white border border-[#E2E8F0] hover:border-[#4F46E5]/40 rounded-2xl p-6 flex flex-col justify-between shadow-2xs transition-all cursor-pointer"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <Badge tone="indigo">{scenario.situation}</Badge>
          <Badge tone={levelTone} mono>
            {scenario.level}
          </Badge>
        </div>

        <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors mb-2 leading-snug">
          {scenario.title}
        </h3>

        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
          {scenario.summary}
        </p>

        <div className="flex items-center gap-2 text-xs text-[#475569] bg-[#FAF9F5] border border-[#E2E8F0] px-3 py-2 rounded-xl mb-4">
          <MapPin className="w-3.5 h-3.5 text-[#4F46E5] shrink-0" />
          <span className="truncate">{scenario.setting}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {scenario.speakers.map((sp, idx) => (
              <div
                key={sp.id}
                className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-mono font-bold ${
                  idx === 0
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-[#4F46E5] text-white'
                }`}
                title={`${sp.name} (${sp.role})`}
              >
                {sp.avatarInitials}
              </div>
            ))}
          </div>
          <span className="text-xs text-[#475569] inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {scenario.duration}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5]">
          <MessagesSquare className="w-3.5 h-3.5" />
          <span>Open Dialogue</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </motion.article>
  );
}
