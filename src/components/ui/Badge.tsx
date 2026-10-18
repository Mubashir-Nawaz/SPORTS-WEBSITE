import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'charcoal' | 'amber' | 'slate' | 'emerald';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'slate',
  className = '',
}) => {
  const variantStyles = {
    blue:
      'bg-blue-50 dark:bg-blue-950/40 text-[#0A559F] dark:text-[#3D8FE0] border-blue-200 dark:border-blue-900/60',
    emerald:
      'bg-blue-50 dark:bg-blue-950/40 text-[#0A559F] dark:text-[#3D8FE0] border-blue-200 dark:border-blue-900/60',
    charcoal:
      'bg-slate-900 text-slate-100 border-slate-700',
    amber:
      'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    slate:
      'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-mono font-medium rounded border ${variantStyles} ${className}`}
    >
      {children}
    </span>
  );
};
