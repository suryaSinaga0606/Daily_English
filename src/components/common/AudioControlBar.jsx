import React from 'react';
import { Volume2, AlertCircle } from 'lucide-react';

const SPEED_OPTIONS = [
  { label: '0.75×', value: 0.75 },
  { label: '1.0×', value: 0.95 },
  { label: '1.2×', value: 1.15 },
];

export default function AudioControlBar({
  accent,
  onChangeAccent,
  rate,
  onChangeRate,
  isSupported = true,
  audioStatusMessage,
  compact = false,
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? '' : 'px-3.5 py-2 rounded-xl bg-[#FAF9F5] border border-[#E2E8F0]'
      }`}
    >
      <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
        <Volume2 className="w-3.5 h-3.5 text-[#4F46E5]" />
        <span className="hidden sm:inline">Voice:</span>
      </div>

      {/* US / UK Accent Switch */}
      <div className="inline-flex rounded-lg bg-white border border-[#E2E8F0] p-0.5">
        <button
          type="button"
          onClick={() => onChangeAccent && onChangeAccent('en-US')}
          className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
            accent === 'en-US'
              ? 'bg-[#0F172A] text-white'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          US
        </button>
        <button
          type="button"
          onClick={() => onChangeAccent && onChangeAccent('en-GB')}
          className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
            accent === 'en-GB'
              ? 'bg-[#0F172A] text-white'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          UK
        </button>
      </div>

      {/* Speed Selector */}
      <div className="inline-flex rounded-lg bg-white border border-[#E2E8F0] p-0.5">
        {SPEED_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChangeRate && onChangeRate(opt.value)}
            className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
              rate === opt.value
                ? 'bg-[#4F46E5] text-white'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {(!isSupported || audioStatusMessage) && (
        <span className="inline-flex items-center gap-1 text-[11px] text-[#B45309] bg-[#F59E0B]/10 px-2 py-0.5 rounded-md">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{audioStatusMessage || 'Audio fallback aktif'}</span>
        </span>
      )}
    </div>
  );
}
