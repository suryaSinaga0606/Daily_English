import React from 'react';

export default function FilterBar({
  label,
  options = [],
  activeValue,
  onSelect,
  className = '',
}) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center gap-2 ${className}`}>
      {label && (
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#475569] shrink-0">
          {label}:
        </span>
      )}
      <div className="flex flex-wrap items-center gap-1.5">
        {options.map((opt) => {
          const val = typeof opt === 'string' ? opt : opt.id;
          const text = typeof opt === 'string' ? opt : opt.label;
          const count = typeof opt === 'object' && opt.count !== undefined ? opt.count : null;
          const isActive = activeValue === val;

          return (
            <button
              key={val}
              type="button"
              onClick={() => onSelect(val)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 border ${
                isActive
                  ? 'bg-[#0F172A] text-[#FAF9F5] border-[#0F172A] shadow-2xs font-semibold'
                  : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#0F172A]'
              }`}
            >
              <span>{text}</span>
              {count !== null && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[#F1F5F9] text-[#64748B]'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
