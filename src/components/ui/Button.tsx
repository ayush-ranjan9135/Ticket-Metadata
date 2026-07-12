import React, { ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  children, 
  disabled, 
  ...props 
}: ButtonProps) {
  return (
    <button
      disabled={isLoading || disabled}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background",
        {
          'bg-white text-black hover:bg-white/90': variant === 'primary',
          'bg-[#111] text-white border border-border hover:bg-[#222]': variant === 'secondary',
          'hover:bg-white/10 text-white': variant === 'ghost',
          'bg-error text-white hover:bg-error/90': variant === 'danger',
        },
        {
          'h-9 px-4 text-xs': size === 'sm',
          'h-11 px-6 text-sm': size === 'md',
          'h-14 px-8 text-base': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
