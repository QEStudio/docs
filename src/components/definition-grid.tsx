/**
 * 定义列表卡片，用于以「标签 - 值」成对形式展示结构化信息（如公司资质、联系方式）。
 *
 * 值若为 URL 会自动渲染为可点击的外链。
 */
import { cn } from '@/lib/cn';
import type { ComponentPropsWithoutRef } from 'react';

interface DefItem {
  /** 左侧标签 */
  label: string;
  /** 右侧值，URL 自动转为链接 */
  value: string;
}

interface DefinitionGridProps extends ComponentPropsWithoutRef<'div'> {
  /** 卡片标题，可选 */
  title?: string;
  /** 标题右侧的年份标记，可选（如「2026」） */
  year?: string;
  items: DefItem[];
}

const URL_RE = /^https?:\/\/\S+$/i;

export function DefinitionGrid({
  title,
  year,
  items,
  className,
  ...props
}: DefinitionGridProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-fd-border bg-fd-card p-5',
        className
      )}
      {...props}
    >
      {(title || year) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="text-base font-semibold text-fd-foreground">
            {title}
          </div>
          {year && (
            <span className="shrink-0 rounded-full border border-fd-border bg-fd-muted/50 px-2.5 py-0.5 text-xs font-medium text-fd-muted-foreground">
              {year}
            </span>
          )}
        </div>
      )}
      <dl className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-0.5 border-b border-fd-border/60 pb-2 sm:border-none sm:pb-0"
          >
            <dt className="text-xs text-fd-muted-foreground">{item.label}</dt>
            <dd className="text-sm text-fd-foreground">
              {URL_RE.test(item.value) ? (
                <a
                  href={item.value}
                  target="_blank"
                  rel="noreferrer"
                  className="text-fd-primary hover:underline"
                >
                  {item.value}
                </a>
              ) : (
                item.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
