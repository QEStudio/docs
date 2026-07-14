import Link from 'next/link';
import { icons } from 'lucide-react';

const iconRegistry = icons as Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>>;
import { Cards, Card } from 'fumadocs-ui/components/card';
import { docTreeConfig } from '@/lib/source';

export default function HomePage() {
  return (
    <main className="relative flex flex-col items-center overflow-hidden">
      {/* decorative background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(60%_120%_at_50%_0%,color-mix(in_oklab,var(--color-fd-primary)_18%,transparent),transparent)]"
      />

      {/* Hero */}
      <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-24 text-center md:py-32">
        <span className="rounded-full border border-fd-border bg-fd-card px-4 py-1 text-sm text-fd-muted-foreground">
          QEStudio 文档中心
        </span>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          欢迎访问{' '}
          <span className="text-fd-primary">QEStudio</span> 系列文档
        </h1>
        <p className="max-w-xl text-fd-muted-foreground md:text-lg">
          这里汇集了 QEStudio 各产品与功能的完整与第三方产物文档，按主题分为多套独立文档，
          帮你快速定位所需内容。
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/docs"
            className="rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            开始阅读
          </Link>
          <Link
            href="/docs/faq"
            className="rounded-lg border border-fd-border px-5 py-2.5 font-medium transition-colors hover:bg-fd-accent/50"
          >
            常见问题
          </Link>
        </div>
      </section>

      {/* Entry cards */}
      <section className="mx-auto w-full max-w-4xl px-4 pb-28">
        <h2 className="mb-5 text-center text-xl font-semibold">浏览文档分类</h2>
        <Cards>
          {docTreeConfig.map((tree) => {
            const Icon = iconRegistry[tree.icon ?? 'BookOpen'] ?? iconRegistry.BookOpen;
            return (
              <Card
                key={tree.name}
                href={`/docs/${tree.name}`}
                title={tree.title}
                description={tree.description}
                icon={<Icon className="size-5" style={{ color: tree.color }} />}
              />
            );
          })}
        </Cards>
      </section>
    </main>
  );
}
