import { docTrees, getLLMText, type DocPage } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const scanned = await Promise.all(
    Object.values(docTrees).flatMap((tree) =>
      tree.source.getPages().map((page) => getLLMText(tree, page as unknown as DocPage)),
    ),
  );

  return new Response(scanned.join('\n\n'));
}
