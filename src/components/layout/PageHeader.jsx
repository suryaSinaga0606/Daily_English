import React from 'react';
import Badge from '../common/Badge';

export default function PageHeader({
  eyebrow,
  title,
  editorialAccent,
  description,
  badge,
  actions,
}) {
  return (
    <div className="border-b border-[#E2E8F0] pb-8 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            {eyebrow && (
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#4F46E5]">
                {eyebrow}
              </span>
            )}
            {badge && <Badge tone="slate">{badge}</Badge>}
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-[1.15]">
            {title}{' '}
            {editorialAccent && (
              <span className="font-serif italic font-normal text-[#4F46E5] text-[1.08em]">
                {editorialAccent}
              </span>
            )}
          </h1>

          {description && (
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
