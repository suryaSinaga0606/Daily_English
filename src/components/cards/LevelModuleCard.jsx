import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Lock,
  PlayCircle,
  BookOpen,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';
import { getStatusMeta } from '../../utils/formatters';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

export default function LevelModuleCard({
  module,
  status = 'locked',
  onCycleStatus,
}) {
  const { cardHover } = useReducedMotionSafe();
  const statusMeta = getStatusMeta(status);

  const StatusIcon =
    status === 'completed'
      ? CheckCircle2
      : status === 'in-progress'
      ? PlayCircle
      : Lock;

  return (
    <motion.article
      whileHover={cardHover}
      className={`bg-white border rounded-2xl p-6 flex flex-col justify-between transition-all shadow-2xs ${statusMeta.borderClass}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="font-mono text-xs font-semibold text-[#475569] bg-[#F8FAFC] px-2.5 py-1 rounded-md border border-[#E2E8F0]">
            {module.code}
          </span>

          <button
            type="button"
            onClick={() => onCycleStatus && onCycleStatus(module.id)}
            title="Click to preview status states (Completed / In Progress / Locked)"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer transition-opacity hover:opacity-85 ${statusMeta.bgClass}`}
          >
            <StatusIcon className="w-3.5 h-3.5" />
            <span>{statusMeta.label}</span>
            <RefreshCw className="w-2.5 h-2.5 opacity-60 ml-0.5" />
          </button>
        </div>

        <h4 className="text-base sm:text-lg font-bold text-[#0F172A] mb-2 leading-snug">
          {module.title}
        </h4>

        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-5">
          {module.description}
        </p>
      </div>

      <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-[#475569]">
          <span className="inline-flex items-center gap-1 font-mono">
            <Clock className="w-3.5 h-3.5 text-[#475569]" />
            {module.estimatedTime}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-[#475569]" />
            {module.lessonsCount} Units
          </span>
        </div>

        <Link
          to={module.linkedRoute}
          className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors ${
            status === 'locked'
              ? 'text-[#475569] hover:text-[#0F172A]'
              : 'text-[#4F46E5] hover:text-[#4338CA]'
          }`}
        >
          <span>{status === 'locked' ? 'Preview' : 'Open'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}
