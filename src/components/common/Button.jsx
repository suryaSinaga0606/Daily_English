import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const VARIANT_STYLES = {
  primary:
    'bg-[#4F46E5] text-white border border-[#4F46E5] hover:bg-[#4338CA] shadow-xs hover:shadow-md hover:shadow-[#4F46E5]/15',
  secondary:
    'bg-[#0F172A] text-[#FAF9F5] border border-[#0F172A] hover:bg-[#1E293B] shadow-xs',
  outline:
    'bg-white text-[#0F172A] border border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] shadow-2xs',
  subtle:
    'bg-[#4F46E5]/8 text-[#4F46E5] border border-[#4F46E5]/15 hover:bg-[#4F46E5]/15',
  ghost:
    'bg-transparent text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] border border-transparent',
};

const SIZE_STYLES = {
  sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
  md: 'px-4.5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3.5 text-sm rounded-xl gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ...rest
}) {
  const baseClasses = `inline-flex items-center justify-center font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/40 disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${
    VARIANT_STYLES[variant] || VARIANT_STYLES.primary
  } ${SIZE_STYLES[size] || SIZE_STYLES.md} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      {...rest}
    >
      {content}
    </motion.button>
  );
}
