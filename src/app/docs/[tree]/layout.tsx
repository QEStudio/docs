import { notFound } from 'next/navigation';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { docTreeConfig, getTree, treeNames } from '@/lib/source';
import { TreeSwitcher } from '@/components/tree-switcher';
import { KeywordHighlighter } from '@/components/keyword-highlighter';

export default async function Layout(props: {
  params: Promise<{ tree: string }>;
  children: React.ReactNode;
}) {
  const params = await props.params;
  const tree = getTree(params.tree);
  if (!tree) notFound();

  return (
    <div
      style={{ '--color-fd-primary': tree.color } as React.CSSProperties}
      className="flex min-h-svh flex-col"
    >
      <DocsLayout
        tree={tree.source.getPageTree()}
        {...baseOptions()}
        sidebar={{ banner: <TreeSwitcher trees={docTreeConfig} /> }}
      >
        {props.children}
      </DocsLayout>
      <KeywordHighlighter />
    </div>
  );
}

export function generateStaticParams() {
  return treeNames.map((tree) => ({ tree }));
}
