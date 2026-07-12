import React from 'react';
import { cn } from '@/utils/cn';

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("glass-card p-6 relative overflow-hidden", className)} {...props}>
      {children}
    </div>
  );
}
