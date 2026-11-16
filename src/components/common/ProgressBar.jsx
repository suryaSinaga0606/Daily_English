import React from 'react';
import { motion } from 'framer-motion';

const BAR_COLORS = {
  indigo: 'bg-[#4F46E5]',
  emerald: 'bg-[#10B981]',
  amber: 'bg-[#F59E0B]',
  rose: 'bg-[#F43F5E]',
  obsidian: 'bg-[#0F172A]',
};

export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  sublabel,
  tone = 'indigo',
  size = 'md',
  showPercentage = true,
  className = '',
}) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  const heightClass = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';
  const fillClass = BAR_COLORS[tone] || BAR_COLORS.indigo;

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercentage || sublabel) && (
        <div className="flex items-center justify-between text-xs mb-1.5">
          <div className="flex items-center gap-2">
            {label && <span className="font-medium text-[#0F172A]">{label}</span>}
            {sublabel && <span className="text-[#475569]">{sublabel}</span>}
          </div>
          {showPercentage && (
            <span className="font-mono font-medium text-[#475569]">{percentage}%</span>
          )}
        </div>
      )}
      <div className={`w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-full overflow-hidden ${heightClass}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full ${fillClass}`}
        />
      </div>
    </div>
  );
}
