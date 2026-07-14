/**
 * 特性卡片与栅格容器，用于在文档中以视觉化卡片展示功能要点。
 *
 * 通过 icon 名称引用内置图标集，卡片支持标题、描述与要点列表。
 */
import { cn } from '@/lib/cn';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import {
  Accessibility,
  Archive,
  ArrowUpCircle,
  BarChart3,
  BookOpen,
  Bot,
  CalendarClock,
  Clock,
  Code,
  Cpu,
  Database,
  Eye,
  FileEdit,
  FileText,
  FlaskConical,
  Gift,
  HeartHandshake,
  LifeBuoy,
  Lightbulb,
  Maximize2,
  MessageSquare,
  Network,
  Rocket,
  Server,
  ServerCog,
  Share2,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Accessibility,
  Archive,
  ArrowUpCircle,
  BarChart3,
  BookOpen,
  Bot,
  CalendarClock,
  Clock,
  Code,
  Cpu,
  Database,
  Eye,
  FileEdit,
  FileText,
  FlaskConical,
  Gift,
  HeartHandshake,
  LifeBuoy,
  Lightbulb,
  Maximize2,
  MessageSquare,
  Network,
  Rocket,
  Server,
  ServerCog,
  Share2,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Wrench,
  Zap,
};

interface FeatureGridProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
}

export function FeatureGrid({ className, children, ...props }: FeatureGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface FeatureCardProps {
  /** 内置图标名称，可选 */
  icon?: string;
  /** 卡片标题 */
  title: string;
  /** 卡片描述 */
  description?: string;
  /** 要点列表 */
  items?: string[];
}

export function FeatureCard({ icon, title, description, items }: FeatureCardProps) {
  const Icon = icon ? iconMap[icon] : undefined;

  return (
    <div className="group relative flex flex-col gap-2.5 rounded-xl border border-fd-border bg-fd-card p-4 transition-all hover:border-fd-primary/30 hover:shadow-sm">
      <div className="flex items-center gap-2.5">
        {Icon && (
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary transition-colors group-hover:bg-fd-primary/15">
            <Icon className="size-4" />
          </span>
        )}
        <h3 className="text-sm font-semibold text-fd-foreground">{title}</h3>
      </div>
      {description && (
        <p className="text-[13px] leading-relaxed text-fd-muted-foreground">
          {description}
        </p>
      )}
      {items && items.length > 0 && (
        <ul className="mt-0.5 flex flex-col gap-1 text-[13px] text-fd-muted-foreground">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-1.5">
              <span className="mt-1.5 size-1 shrink-0 rounded-full bg-fd-primary/50" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
