import React, { useState, useEffect, useCallback } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import DesktopSidebar from '../navigation/DesktopSidebar';
import MobileNav from '../navigation/MobileNav';
import TopUtilityBar from '../navigation/TopUtilityBar';
import Footer from './Footer';
import { useLenisScroll } from '../../hooks/useLenisScroll';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';

export default function AppLayout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const location = useLocation();
  const { pageVariants } = useReducedMotionSafe();

  useLenisScroll();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  const handleCloseMobileNav = useCallback(() => {
    setIsMobileNavOpen(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#0F172A] overflow-x-hidden">
      <DesktopSidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
      />

      <MobileNav isOpen={isMobileNavOpen} onClose={handleCloseMobileNav} />

      <div
        className={`flex-1 flex flex-col min-w-0 transition-[padding] duration-240 ease-out ${
          isSidebarCollapsed ? 'lg:pl-[80px]' : 'lg:pl-[268px]'
        }`}
      >
        <TopUtilityBar onOpenMobileNav={() => setIsMobileNavOpen(true)} />

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </div>
  );
}
