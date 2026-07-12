import React, { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "w-full bg-black/50 border rounded-xl px-4 py-3 text-white placeholder-text-secondary/40 focus:outline-none focus:ring-2 transition-all text-sm shadow-inner",
          error 
            ? "border-error focus:ring-error/20 focus:border-error/30" 
            : "border-white/10 focus:ring-white/20 focus:border-white/30",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
