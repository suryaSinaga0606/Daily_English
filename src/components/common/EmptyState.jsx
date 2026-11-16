import React from 'react';
import { SearchX } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  title = 'No matching items found',
  description = 'Try adjusting your search query or clearing the active category and level filters.',
  onReset,
}) {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-10 text-center max-w-lg mx-auto my-6">
      <div className="w-12 h-12 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center mx-auto mb-4 text-[#475569]">
        <SearchX className="w-5 h-5" />
      </div>
      <h3 className="text-base font-bold text-[#0F172A] mb-1.5">{title}</h3>
      <p className="text-sm text-[#475569] leading-relaxed mb-5">{description}</p>
      {onReset && (
        <Button variant="outline" size="sm" onClick={onReset}>
          Reset All Filters
        </Button>
      )}
    </div>
  );
}
