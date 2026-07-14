/**
 * 数据指标展示组件，用于突出关键运营数据（用户量、可用性等）。
 *
 * 以分隔栅格呈现，自适应列数，适合作为平台实力的速览。
 */
import { cn } from '@/lib/cn';
import type { ComponentPropsWithoutRef } from 'react';

interface StatItem {
  /** 指标数值，如 200,000+ */
  value: string;
  /** 指标说明 */
  label: string;
}

interface StatsProps extends ComponentPropsWithoutRef<'div'> {
  items: StatItem[];
}

export function Stats({ items, className, ...props }: StatsProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-fd-border bg-fd-border sm:grid-cols-3 lg:grid-cols-5',
        className
      )}
      {...props}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center gap-1 bg-fd-card px-4 py-5 text-center"
        >
          <span className="text-xl font-bold text-fd-foreground">{item.value}</span>
          <span className="text-xs text-fd-muted-foreground">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
