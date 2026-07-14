/**
 * 文档树切换器组件。
 *
 * 在顶部导航栏展示当前文档树，并支持下拉切换不同文档分类。
 * 包含图标、标题、描述及当前激活状态标识。
 */
'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { icons } from 'lucide-react';
import type { DocTreeConfig } from '@/lib/source';

function getIcon(name?: string) {
  const registry = icons as Record<
    string,
    React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  >;
  return registry[name ?? 'FileText'] ?? registry.FileText;
}

export function TreeSwitcher({ trees }: { trees: DocTreeConfig[] }) {
  const params = useParams<{ tree: string }>();
  const current = params.tree ?? trees[0]?.name;

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const currentTree = trees.find((t) => t.name === current);
  const CurrentIcon = getIcon(currentTree?.icon);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center gap-2 rounded-lg border border-fd-border bg-fd-popover px-2.5 py-2 text-left hover:bg-fd-accent/50"
      >
        <CurrentIcon className="size-4 shrink-0" style={{ color: currentTree?.color }} />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[0.7rem] font-medium text-fd-muted-foreground">
            Documentation
          </span>
          <span className="truncate text-sm font-semibold text-fd-foreground">
            {currentTree?.title ?? current}
          </span>
        </span>
        <ChevronsUpDown className="size-4 shrink-0 text-fd-muted-foreground" />
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-50 mt-1.5 flex flex-col gap-1 rounded-lg border border-fd-border bg-fd-popover p-1 shadow-md">
          {trees.map((tree) => {
            const Icon = getIcon(tree.icon);
            const active = tree.name === current;
            return (
              <Link
                key={tree.name}
                href={`/docs/${tree.name}`}
                onClick={() => setOpen(false)}
                className={`flex items-start gap-2.5 rounded-md p-2 ${
                  active ? 'bg-fd-accent/60' : 'hover:bg-fd-accent/40'
                }`}
              >
                <Icon
                  className="mt-0.5 size-4 shrink-0"
                  style={{ color: tree.color }}
                />
                <span className="flex min-w-0 flex-col">
                  <span className="text-sm font-medium text-fd-foreground">
                    {tree.title}
                  </span>
                  {tree.description && (
                    <span className="truncate text-xs text-fd-muted-foreground">
                      {tree.description}
                    </span>
                  )}
                </span>
                {active && (
                  <Check className="ml-auto mt-0.5 size-4 shrink-0 text-fd-primary" />
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
