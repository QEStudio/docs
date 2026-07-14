import {
  docTrees,
  getLLMText,
  getPageMarkdownUrl,
  getTree,
  type DocPage,
} from '@/lib/source';
import { notFound } from 'next/navigation';

export const revalidate = false;

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ tree: string; slug?: string[] }> },
) {
  const { tree: treeName, slug } = await params;
  const tree = getTree(treeName);
  if (!tree) notFound();

  const page = tree.source.getPage(slug?.slice(0, -1)) as unknown as DocPage | undefined;
  if (!page) notFound();

  return new Response(await getLLMText(tree, page), {
    headers: {
      'Content-Type': 'text/markdown',
    },
  });
}

export function generateStaticParams() {
  return Object.values(docTrees).flatMap((tree) =>
    tree.source.getPages().map((page) => ({
      tree: tree.name,
      slug: getPageMarkdownUrl(tree, page as unknown as DocPage).segments,
    })),
  );
}
