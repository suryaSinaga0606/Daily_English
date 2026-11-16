import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
  X,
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

export default function MobileNav({ isOpen, onClose }) {
  const location = useLocation();
  const { effectiveStreak, state } = useLearningProgress();

  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#0F172A]/40 backdrop-blur-[2px]"
            onClick={onClose}
          />

          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[290px] max-w-[85vw] h-full bg-white border-r border-[#E2E8F0] flex flex-col z-10 shadow-2xl"
          >
            <div className="h-16 px-5 flex items-center justify-between border-b border-[#E2E8F0] bg-[#FAF9F5]">
              <NavLink to="/" className="flex items-center gap-3" onClick={onClose}>
                <div className="w-8 h-8 rounded-xl bg-[#0F172A] flex items-center justify-center">
                  <span className="font-serif italic text-base text-[#FAF9F5] font-semibold">
                    D<span className="text-[#10B981]">.</span>
                  </span>
                </div>
                <div>
                  <span className="font-heading font-bold text-sm text-[#0F172A] block">
                    {SITE_METADATA.name}
                  </span>
                  <span className="text-[11px] text-[#475569] block">
                    Modern Academic EdTech
                  </span>
                </div>
              </NavLink>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="p-2 rounded-xl bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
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
                    onClick={onClose}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#4F46E5]/10 text-[#4F46E5] font-semibold'
                        : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <IconComponent
                        className={`w-[18px] h-[18px] ${
                          isActive ? 'text-[#4F46E5]' : 'text-[#475569]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF9F5] border border-[#E2E8F0] text-[#475569]">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>

            <div className="p-4 border-t border-[#E2E8F0] bg-[#FAF9F5]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#0F172A]">Study Streak</span>
                <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#B45309]">
                  <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
                  {effectiveStreak.current} Days · {state.totalXP} XP
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
