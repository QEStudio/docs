"use client";

import { cn } from '@/lib/cn';
import type { ReactNode } from 'react';

interface EnvironmentDetailsProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function EnvironmentDetails({
  title = 'Environment Details',
  className,
  children,
}: EnvironmentDetailsProps) {
  return (
    <details
      className={cn(
        'group rounded-xl border border-fd-border bg-fd-card p-4 transition-colors',
        className
      )}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-fd-foreground marker:text-fd-muted-foreground">
        <span>{title}</span>
        <span className="text-xs text-fd-muted-foreground transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="mt-3 text-[13px] leading-relaxed text-fd-muted-foreground">
        {children}
      </div>
    </details>
  );
}
