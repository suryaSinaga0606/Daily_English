import React from 'react';

export default function FilterBar({
  label,
  options = [],
  activeValue,
  onSelect,
  className = '',
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
          {label}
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
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 border ${
                isActive
                  ? 'bg-[#0F172A] text-[#FAF9F5] border-[#0F172A] shadow-2xs'
                  : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#0F172A]'
              }`}
            >
              <span>{text}</span>
              {count !== null && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'bg-[#F8FAFC] text-[#475569]'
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
