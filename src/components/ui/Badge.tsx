import React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'warning' | 'error' | 'default';
}

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border",
        {
          'bg-white/10 text-white border-white/20': variant === 'default',
          'text-success border-success/30': variant === 'success',
          'text-warning border-warning/30': variant === 'warning',
          'text-error border-error/30': variant === 'error',
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
