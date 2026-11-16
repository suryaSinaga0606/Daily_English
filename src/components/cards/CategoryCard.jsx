import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Clock,
  Sparkles,
  MessagesSquare,
  ArrowUpRight,
} from 'lucide-react';
import Badge from '../common/Badge';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

const ICON_MAP = {
  BookOpen,
  Clock,
  Sparkles,
  MessagesSquare,
};

const ACCENT_ICON_BG = {
  indigo: 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/20',
  emerald: 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/20',
  amber: 'bg-[#F59E0B]/12 text-[#B45309] border-[#F59E0B]/25',
  rose: 'bg-[#F43F5E]/10 text-[#BE123C] border-[#F43F5E]/20',
};

export default function CategoryCard({ category }) {
  const { cardHover } = useReducedMotionSafe();
  const IconComponent = ICON_MAP[category.icon] || BookOpen;
  const iconBoxStyle = ACCENT_ICON_BG[category.accent] || ACCENT_ICON_BG.indigo;

  return (
    <motion.div whileHover={cardHover} className="h-full">
      <Link
        to={category.path}
        className="group h-full bg-white border border-[#E2E8F0] hover:border-[#4F46E5]/40 rounded-2xl p-6 flex flex-col justify-between shadow-2xs transition-all duration-200 block"
      >
        <div>
          <div className="flex items-center justify-between gap-3 mb-5">
            <div
              className={`w-11 h-11 rounded-xl border flex items-center justify-center ${iconBoxStyle}`}
            >
              <IconComponent className="w-5 h-5" />
            </div>
            <Badge tone={category.accent} mono>
              {category.countLabel}
            </Badge>
          </div>

          <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors mb-2">
            {category.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {category.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#0F172A] group-hover:text-[#4F46E5]">
          <span>Explore Module</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </motion.div>
  );
}
