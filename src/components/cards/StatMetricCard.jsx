import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

const TONE_ICON_STYLES = {
  indigo: 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/20',
  emerald: 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/20',
  amber: 'bg-[#F59E0B]/12 text-[#B45309] border-[#F59E0B]/25',
  rose: 'bg-[#F43F5E]/10 text-[#BE123C] border-[#F43F5E]/20',
};

export default function StatMetricCard({
  label,
  value,
  unit,
  subtext,
  icon: Icon,
  tone = 'indigo',
}) {
  const { cardHover } = useReducedMotionSafe();
  const iconClasses = TONE_ICON_STYLES[tone] || TONE_ICON_STYLES.indigo;

  return (
    <motion.div
      whileHover={cardHover}
      className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 shadow-2xs flex flex-col justify-between"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
          {label}
        </span>
        {Icon && (
          <div
            className={`w-9 h-9 rounded-xl border flex items-center justify-center ${iconClasses}`}
          >
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0F172A] tracking-tight">
            {value}
          </span>
          {unit && (
            <span className="text-xs font-mono font-semibold text-[#475569]">
              {unit}
            </span>
          )}
        </div>
        {subtext && (
          <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
            {subtext}
          </p>
        )}
      </div>
    </motion.div>
  );
}
