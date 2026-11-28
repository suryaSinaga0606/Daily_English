import React from 'react';
import { motion } from 'framer-motion';

export default function TenseTimeline({ group, aspect, name }) {
  // Compute visual coordinates along Past (20%) — Now (50%) — Future (80%)
  const anchorX =
    group === 'Past'
      ? 24
      : group === 'Present'
        ? 50
        : group === 'Future'
          ? 78
          : 62; // Past Future sits between Past viewpoint (24%) and projected point (62%)

  const isContinuous = aspect.includes('Continuous');
  const isPerfect = aspect.includes('Perfect');
  const isPastFuture = group === 'Past Future';

  return (
    <div className="p-5 rounded-2xl bg-[#FAF9F5] border border-[#E2E8F0]">
      <div className="flex items-center justify-between text-xs mb-4">
        <span className="font-mono font-semibold uppercase tracking-wider text-[#64748B]">
          Visual Linimasa Tense
        </span>
        <span className="font-mono text-xs text-[#4F46E5] font-bold">
          {name} ({group} · {aspect})
        </span>
      </div>

      <div className="relative h-24 flex items-center px-4 select-none">
        {/* Horizontal Axis Line */}
        <div className="w-full h-1 bg-[#CBD5E1] rounded-full relative">
          {/* Past Marker */}
          <div className="absolute left-[20%] -top-2.5 flex flex-col items-center -translate-x-1/2">
            <div className="w-3 h-3 rounded-full bg-white border-2 border-[#475569] shadow-2xs" />
            <span className="mt-2.5 font-mono text-[10px] uppercase tracking-wider text-[#64748B] font-semibold">
              Past
            </span>
          </div>

          {/* Present / NOW Marker */}
          <div className="absolute left-[50%] -top-3.5 flex flex-col items-center -translate-x-1/2">
            <div className="w-4 h-4 rounded-full bg-[#0F172A] ring-4 ring-[#0F172A]/15 shadow-xs" />
            <span className="mt-2.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#0F172A]">
              Now
            </span>
          </div>

          {/* Future Marker */}
          <div className="absolute left-[80%] -top-2.5 flex flex-col items-center -translate-x-1/2">
            <div className="w-3 h-3 rounded-full bg-white border-2 border-[#475569] shadow-2xs" />
            <span className="mt-2.5 font-mono text-[10px] uppercase tracking-wider text-[#64748B] font-semibold">
              Future
            </span>
          </div>

          {/* Past Future Reference Span */}
          {isPastFuture && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute top-[-16px] left-[20%] w-[42%] h-4 border-t-2 border-dashed border-[#F43F5E] rounded-t-lg"
            />
          )}

          {/* Perfect Aspect Span */}
          {isPerfect && (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.35 }}
              style={{
                left: `${Math.max(8, anchorX - 18)}%`,
                width: '18%',
                transformOrigin: 'left',
              }}
              className="absolute -top-1.5 h-4 bg-[#10B981]/30 border border-[#10B981] rounded-full"
            />
          )}

          {/* Active Tense Indicator Marker */}
          <motion.div
            key={`${group}-${aspect}`}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            style={{ left: `${anchorX}%` }}
            className="absolute -top-4 -translate-x-1/2 flex flex-col items-center"
          >
            <div
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold text-white shadow-xs -mt-6 mb-1 whitespace-nowrap ${isContinuous ? 'bg-[#4F46E5]' : 'bg-[#10B981]'
                }`}
            >
              {aspect === 'Simple' && group === 'Present'
                ? 'Kebiasaan / Fakta'
                : isContinuous
                  ? 'Sedang Berlangsung'
                  : isPerfect
                    ? 'Telah Terjadi'
                    : 'Titik Aksi'}
            </div>
            <div
              className={`w-4 h-4 rounded-full border-2 border-white shadow-md ${isContinuous
                  ? 'bg-[#4F46E5] ring-4 ring-[#4F46E5]/25'
                  : 'bg-[#10B981] ring-4 ring-[#10B981]/25'
                }`}
            />
          </motion.div>
        </div>
      </div>

      <div className="mt-2 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
        <span>
          <strong className="text-[#0F172A]">Waktu:</strong> {group}
        </span>
        <span>
          <strong className="text-[#0F172A]">Aspek:</strong> {aspect}
        </span>
      </div>
    </div>
  );
}
