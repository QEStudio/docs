import { notFound } from 'next/navigation';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { getMDXComponents } from '@/components/mdx';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getPageImage, getPageMarkdownUrl, getTree, type DocPage } from '@/lib/source';
import { gitConfig } from '@/lib/shared';
import type { Metadata } from 'next';

export default async function Page(props: {
  params: Promise<{ tree: string; slug?: string[] }>;
}) {
  const params = await props.params;
  const tree = getTree(params.tree);
  if (!tree) notFound();

  const rawPage = tree.source.getPage(params.slug);
  if (!rawPage) notFound();
  const page = rawPage as unknown as DocPage;

  const MDX = page.data.body;
  const markdownUrl = getPageMarkdownUrl(tree, page).url;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex flex-row gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/${tree.dir}/${page.path}`}
        />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(tree.source, rawPage),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return Object.values(
    (await import('@/lib/source')).docTrees,
  ).flatMap((tree) => tree.source.generateParams().map((p) => ({ tree: tree.name, ...p })));
}

export async function generateMetadata(props: {
  params: Promise<{ tree: string; slug?: string[] }>;
}): Promise<Metadata> {
  const params = await props.params;
  const tree = getTree(params.tree);
  if (!tree) notFound();

  const page = tree.source.getPage(params.slug) as unknown as DocPage | undefined;
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      images: getPageImage(tree, page).url,
    },
  };
}
