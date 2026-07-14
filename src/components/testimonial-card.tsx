"use client";

/**
 * 用户评价卡片组件，用于展示用户头像、名称及评价内容。
 *
 * 适用于用户反馈、推荐语、评价列表等场景。
 * 支持传入外部头像 URL，未提供或加载失败时回退为名称首字头像，避免破图与布局抖动。
 */
import { useState } from 'react';
import { cn } from '@/lib/cn';
import type { ComponentPropsWithoutRef } from 'react';

interface TestimonialCardProps extends ComponentPropsWithoutRef<'div'> {
  /** 用户头像 URL，可选 */
  avatar?: string;
  /** 用户名称 */
  name: string;
  /** 评价内容 */
  content: string;
}

function getInitials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return '?';
  // 含中文时取末字，否则取首字母大写
  if (/[一-龥]/.test(trimmed)) return trimmed.slice(-1);
  return trimmed.slice(0, 1).toUpperCase();
}

export function TestimonialCard({
  avatar,
  name,
  content,
  className,
  ...props
}: TestimonialCardProps) {
  const [errored, setErrored] = useState(false);
  const showAvatar = Boolean(avatar) && !errored;

  return (
    <div
      className={cn(
        'group relative flex items-start gap-4 rounded-xl border border-fd-border bg-gradient-to-br from-fd-card to-fd-card/80 p-3.5 transition-all hover:border-fd-primary/30 hover:shadow-sm',
        className
      )}
      {...props}
    >
      <div className="absolute inset-x-0 top-0 h-1 rounded-t-xl bg-gradient-to-r from-fd-primary/0 via-fd-primary/20 to-fd-primary/0 opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="relative size-9 shrink-0">
        {showAvatar ? (
          <img
            src={avatar}
            alt={name}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setErrored(true)}
            className="size-9 rounded-full object-cover ring-2 ring-fd-border transition group-hover:ring-fd-primary/20"
          />
        ) : (
          <div className="flex size-9 items-center justify-center rounded-full bg-fd-primary/10 text-sm font-medium text-fd-primary ring-2 ring-fd-border transition group-hover:ring-fd-primary/20">
            {getInitials(name)}
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1.5 pt-0.5">
        <span className="text-sm font-medium text-fd-foreground">{name}</span>
        <p className="text-[13px] leading-relaxed text-fd-muted-foreground">
          {content}
        </p>
      </div>
    </div>
  );
}
