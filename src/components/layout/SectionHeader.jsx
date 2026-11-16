import React from 'react';

export default function SectionHeader({
  eyebrow,
  title,
  editorialWord,
  subtitle,
  action,
  className = 'mb-6',
}) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 ${className}`}
    >
      <div>
        {eyebrow && (
          <span className="block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#4F46E5] mb-1.5">
            {eyebrow}
          </span>
        )}
        <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
          {title}{' '}
          {editorialWord && (
            <span className="font-serif italic font-normal text-[#4F46E5] text-[1.08em]">
              {editorialWord}
            </span>
          )}
        </h2>
        {subtitle && (
          <p className="text-sm text-[#475569] mt-1 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
