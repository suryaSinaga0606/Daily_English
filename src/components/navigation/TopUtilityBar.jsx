import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Sparkles, Flame, BookmarkCheck, ArrowUpRight } from 'lucide-react';
import { NAVIGATION_ITEMS, SITE_METADATA } from '../../utils/constants';
import { useLearningProgress } from '../../hooks/useLearningProgress';

export default function TopUtilityBar({ onOpenMobileNav }) {
  const location = useLocation();
  const { effectiveStreak, state, totalBookmarks } = useLearningProgress();

  const currentNav =
    NAVIGATION_ITEMS.find((item) =>
      item.path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(item.path)
    ) || NAVIGATION_ITEMS[0];

  return (
    <header className="sticky top-0 z-20 h-16 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#E2E8F0] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
      {/* Left: Mobile Menu Button & Active Section Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-xl bg-white border border-[#E2E8F0] text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <Link to="/" className="lg:hidden flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#0F172A] flex items-center justify-center">
            <span className="font-serif italic text-sm text-[#FAF9F5] font-semibold">
              D<span className="text-[#10B981]">.</span>
            </span>
          </div>
          <span className="font-heading font-bold text-sm text-[#0F172A]">
            {SITE_METADATA.name}
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-2 text-xs text-[#475569]">
          <span className="font-medium text-[#475569]">{currentNav.group}</span>
          <span className="text-[#CBD5E1]">/</span>
          <span className="font-semibold text-[#0F172A]">{currentNav.label}</span>
        </div>
      </div>

      {/* Right: Quick Status & Practice Shortcut */}
      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          to="/vocabulary"
          title="Saved Bookmarks"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1] transition-colors"
        >
          <BookmarkCheck className="w-3.5 h-3.5 text-[#4F46E5]" />
          <span>{totalBookmarks} Saved</span>
        </Link>

        <Link
          to="/progress"
          title="Learning Progress Dashboard"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-[#0F172A] hover:border-[#CBD5E1] transition-colors"
        >
          <span className="inline-flex items-center gap-1 text-[#B45309] font-mono">
            <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
            {effectiveStreak.current}d
          </span>
          <span className="text-[#E2E8F0]">|</span>
          <span className="font-mono text-[#4F46E5]">
            {state.totalXP} XP
          </span>
        </Link>

        <Link
          to="/practice/grammar-quiz"
          className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0F172A] text-[#FAF9F5] text-xs font-medium hover:bg-[#1E293B] transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
          <span>Quick Practice</span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
        </Link>
      </div>
    </header>
  );
}
