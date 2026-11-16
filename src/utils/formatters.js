export function getLevelBadgeTone(level = '') {
  const normalized = level.toLowerCase();
  if (normalized.includes('beginner') || normalized.includes('a1') || normalized.includes('a2')) {
    return 'emerald';
  }
  if (normalized.includes('intermediate') || normalized.includes('b1') || normalized.includes('b2')) {
    return 'indigo';
  }
  if (normalized.includes('advanced') || normalized.includes('c1') || normalized.includes('c2')) {
    return 'amber';
  }
  return 'slate';
}

export function getStatusMeta(status = 'locked') {
  switch (status) {
    case 'completed':
      return {
        label: 'Completed',
        tone: 'emerald',
        dotClass: 'bg-[#10B981]',
        borderClass: 'border-[#10B981]/30',
        bgClass: 'bg-[#10B981]/8 text-[#065F46]',
      };
    case 'in-progress':
      return {
        label: 'In Progress',
        tone: 'indigo',
        dotClass: 'bg-[#4F46E5]',
        borderClass: 'border-[#4F46E5]/35',
        bgClass: 'bg-[#4F46E5]/10 text-[#4F46E5]',
      };
    case 'locked':
    default:
      return {
        label: 'Locked',
        tone: 'slate',
        dotClass: 'bg-[#94A3B8]',
        borderClass: 'border-[#E2E8F0]',
        bgClass: 'bg-[#F8FAFC] text-[#475569]',
      };
  }
}

export function formatNumber(num) {
  if (typeof num !== 'number') return '0';
  return new Intl.NumberFormat('en-US').format(num);
}
