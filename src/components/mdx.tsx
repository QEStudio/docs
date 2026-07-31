/**
 * 为 MDX 内容提供自定义组件映射。
 *
 * 基于 fumadocs-ui 的默认 MDX 组件扩展，
 * 注册 TestimonialCard 等自定义组件，使其可在 MDX 文档中直接使用。
 */
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Info, MessageSquare } from 'lucide-react';
import type { MDXComponents } from 'mdx/types';
import { TestimonialCard } from './testimonial-card';
import { FeatureCard, FeatureGrid } from './feature-card';
import { Stats } from './stats';
import { DefinitionGrid } from './definition-grid';
import { EnvironmentDetails } from './environment-details';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    TestimonialCard,
    FeatureCard,
    FeatureGrid,
    Stats,
    DefinitionGrid,
    EnvironmentDetails,
    Accordion,
    Accordions,
    Info,
    MessageSquare,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
