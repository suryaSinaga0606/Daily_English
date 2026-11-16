import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  Compass,
  BookOpen,
  Clock,
  Sparkles,
  MessagesSquare,
  PenTool,
  BarChart3,
  Info,
  PanelLeftClose,
  PanelLeftOpen,
  Flame,
} from 'lucide-react';
import { NAVIGATION_ITEMS, SITE_METADATA } from '../../utils/constants';
import { useLearningProgress } from '../../hooks/useLearningProgress';

const ICON_MAP = {
  Home,
  Compass,
  BookOpen,
  Clock,
  Sparkles,
  MessagesSquare,
  PenTool,
  BarChart3,
  Info,
};

export default function DesktopSidebar({ isCollapsed, onToggleCollapse }) {
  const location = useLocation();
  const { effectiveStreak, userLevel, state } = useLearningProgress();

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 268 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="hidden lg:flex flex-col fixed top-0 left-0 bottom-0 z-30 bg-white border-r border-[#E2E8F0] select-none"
      aria-label="Primary Sidebar Navigation"
    >
      {/* Brand Header */}
      <div className="h-18 px-5 flex items-center justify-between border-b border-[#E2E8F0]">
        <NavLink
          to="/"
          className="flex items-center gap-3 overflow-hidden focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-[#0F172A] flex items-center justify-center shrink-0 shadow-xs">
            <span className="font-serif italic text-lg text-[#FAF9F5] font-semibold leading-none">
              D<span className="text-[#10B981]">.</span>
            </span>
          </div>
          {!isCollapsed && (
            <div className="flex flex-col min-w-0">
              <span className="font-heading font-bold text-[15px] tracking-tight text-[#0F172A] truncate">
                {SITE_METADATA.name}
              </span>
              <span className="text-[11px] text-[#475569] truncate">
                Academic EdTech
              </span>
            </div>
          )}
        </NavLink>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="p-1.5 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer shrink-0"
        >
          {isCollapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-1">
        {NAVIGATION_ITEMS.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Home;
          const isActive =
            item.path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.path);

          return (
            <NavLink
              key={item.id}
              to={item.path}
              title={isCollapsed ? item.label : undefined}
              className={`group relative flex items-center ${
                isCollapsed ? 'justify-center px-2' : 'justify-between px-3.5'
              } py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'text-[#4F46E5] bg-[#4F46E5]/8 font-semibold'
                  : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#4F46E5]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}

              <div className="flex items-center gap-3 min-w-0">
                <IconComponent
                  className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#4F46E5]'
                      : 'text-[#475569] group-hover:text-[#0F172A]'
                  }`}
                />
                {!isCollapsed && (
                  <span className="truncate">{item.label}</span>
                )}
              </div>

              {!isCollapsed && item.badge && (
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                    isActive
                      ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/20'
                      : 'bg-[#FAF9F5] text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Study Cadence Card */}
      <div className="p-3 border-t border-[#E2E8F0] bg-[#FAF9F5]/60">
        {isCollapsed ? (
          <NavLink
            to="/progress"
            title="Study Streak Preview"
            className="w-full py-2.5 rounded-xl bg-white border border-[#E2E8F0] flex flex-col items-center justify-center gap-1 hover:border-[#4F46E5]/30 transition-colors"
          >
            <Flame className="w-4 h-4 text-[#F59E0B]" />
            <span className="text-[10px] font-mono font-semibold text-[#0F172A]">
              {effectiveStreak.current}d
            </span>
          </NavLink>
        ) : (
          <div className="p-3.5 rounded-xl bg-white border border-[#E2E8F0] shadow-2xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                Lvl {userLevel.level} · {state.totalXP} XP
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#B45309] bg-[#F59E0B]/12 px-2 py-0.5 rounded-full">
                <Flame className="w-3 h-3 text-[#F59E0B]" />
                {effectiveStreak.current}d Streak
              </span>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              {userLevel.title} — Goal: {state.dailyGoal}m/day.
            </p>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
