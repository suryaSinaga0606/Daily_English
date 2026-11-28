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
    <div className="border-b border-[#E2E8F0] pb-6 mb-7">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            {eyebrow && (
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#4F46E5]">
                {eyebrow}
              </span>
            )}
            {badge && <Badge tone="slate" size="xs">{badge}</Badge>}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-[1.2]">
            {title}{' '}
            {editorialAccent && (
              <span className="font-serif italic font-normal text-[#4F46E5] text-[1.05em]">
                {editorialAccent}
              </span>
            )}
          </h1>

          {description && (
            <p className="mt-2.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
