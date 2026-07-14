import * as collections from 'collections/server';
import fs from 'node:fs';
import path from 'node:path';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import type { TOCItemType } from 'fumadocs-core/toc';
import type { MDXComponents } from 'mdx/types';
import { docsContentRoute, docsImageRoute, docsRoute } from './shared';

export interface DocTreeConfig {
  name: string;
  title: string;
  description?: string;
  icon?: string;
  color?: string;
  dir: string;
  default?: boolean;
  order?: number;
}

const docsDir = path.join(process.cwd(), 'content', 'docs');
const DEFAULT_ICON = 'FileText';
const DEFAULT_COLOR = '#6366f1';

function listCategories(): string[] {
  if (!fs.existsSync(docsDir)) return [];
  return fs
    .readdirSync(docsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function readCategoryMeta(name: string): Partial<DocTreeConfig> {
  const file = path.join(docsDir, name, '_category.json');
  if (fs.existsSync(file)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
      return {
        title: parsed.title,
        description: parsed.description,
        icon: parsed.icon,
        color: parsed.color,
        default: parsed.default,
        order: parsed.order,
      };
    } catch {
      return {};
    }
  }
  return {};
}

/**
 * Categories are discovered automatically from `content/docs/*`.
 * Each folder becomes a documentation tree; its display metadata
 * (title / description / icon / color) comes from an optional
 * `_category.json` inside the folder, falling back to the folder name.
 */
export const docTreeConfig: DocTreeConfig[] = listCategories().map((name) => {
  const meta = readCategoryMeta(name);
  return {
    name,
    title: meta.title ?? name,
    description: meta.description,
    icon: meta.icon ?? DEFAULT_ICON,
    color: meta.color ?? DEFAULT_COLOR,
    dir: `content/docs/${name}`,
    default: meta.default,
    order: meta.order,
  };
}).sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

type AnyCollection = {
  toFumadocsSource: () => Parameters<typeof loader>[0]['source'];
};

const collectionMap = collections as unknown as Record<string, AnyCollection>;

export interface DocTree extends DocTreeConfig {
  source: ReturnType<typeof loader>;
}

export interface DocPage {
  slugs: string[];
  url: string;
  path: string;
  data: {
    title: string;
    description?: string;
    full?: boolean;
    toc: TOCItemType[];
    body: React.ComponentType<{ components?: MDXComponents }>;
    getText: (key: string) => Promise<string>;
  };
}

function buildSource(config: DocTreeConfig) {
  const collection = collectionMap[config.name];
  if (!collection) {
    throw new Error(
      `Missing "defineDocs" export named "${config.name}" in source.config.ts. Run the config generator (scripts/gen-source-config.mjs).`,
    );
  }
  return loader({
    baseUrl: `${docsRoute}/${config.name}`,
    source: collection.toFumadocsSource(),
    plugins: [lucideIconsPlugin()],
  });
}

export const docTrees = Object.fromEntries(
  docTreeConfig.map((config) => [
    config.name,
    { ...config, source: buildSource(config) } as DocTree,
  ]),
) as Record<string, DocTree>;

export const treeNames = Object.keys(docTrees);
export const defaultTree =
  docTreeConfig.find((c) => c.default)?.name ?? treeNames[0];

export function getTree(name: string): DocTree | undefined {
  return docTrees[name];
}

export function getPageImage(tree: DocTree, page: DocPage) {
  const segments = [...page.slugs, 'image.png'];

  return {
    segments,
    url: `${docsImageRoute}/${tree.name}/${segments.join('/')}`,
  };
}

export function getPageMarkdownUrl(tree: DocTree, page: DocPage) {
  const segments = [...page.slugs, 'content.md'];

  return {
    segments,
    url: `${docsContentRoute}/${tree.name}/${segments.join('/')}`,
  };
}

export async function getLLMText(tree: DocTree, page: DocPage) {
  const processed = await page.data.getText('processed');

  return `# ${page.data.title} (${page.url})

${processed}`;
}

export { docsRoute, docsContentRoute, docsImageRoute };
