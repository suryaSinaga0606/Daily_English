import React from 'react';

const TONE_STYLES = {
  indigo: 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/20',
  emerald: 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/25',
  amber: 'bg-[#F59E0B]/12 text-[#B45309] border-[#F59E0B]/25',
  rose: 'bg-[#F43F5E]/10 text-[#BE123C] border-[#F43F5E]/20',
  obsidian: 'bg-[#0F172A] text-[#FAF9F5] border-[#0F172A]',
  slate: 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]',
};

export default function Badge({
  children,
  tone = 'slate',
  size = 'sm',
  mono = false,
  className = '',
}) {
  const toneClass = TONE_STYLES[tone] || TONE_STYLES.slate;
  const sizeClass =
    size === 'xs'
      ? 'px-2 py-0.5 text-[11px]'
      : size === 'md'
      ? 'px-3 py-1 text-xs'
      : 'px-2.5 py-0.5 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium tracking-tight ${sizeClass} ${toneClass} ${
        mono ? 'font-mono' : ''
      } ${className}`}
    >
      {children}
    </span>
  );
}
