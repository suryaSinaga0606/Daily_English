import React from 'react';
import { Link } from 'react-router-dom';
import { NAVIGATION_ITEMS, SITE_METADATA } from '../../utils/constants';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E2E8F0] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E2E8F0]">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-7 h-7 rounded-lg bg-[#0F172A] flex items-center justify-center">
                <span className="font-serif italic text-sm text-[#FAF9F5] font-semibold">
                  D<span className="text-[#10B981]">.</span>
                </span>
              </div>
              <span className="font-heading font-bold text-base text-[#0F172A]">
                {SITE_METADATA.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              “{SITE_METADATA.tagline}” — Modern Academic & Sleek Interactive EdTech platform.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="text-xs font-medium text-[#475569] hover:text-[#4F46E5] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#475569]">
          <span>
            © {new Date().getFullYear()} Daily English. Built with React, Tailwind CSS v4 & Framer Motion.
          </span>
          <span className="font-mono text-[11px] text-[#475569]">
            {SITE_METADATA.stage}
          </span>
        </div>
      </div>
    </footer>
  );
}
