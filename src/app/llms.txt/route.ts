import { docTrees } from '@/lib/source';
import { llms } from 'fumadocs-core/source';

export const revalidate = false;

export function GET() {
  const index = Object.values(docTrees)
    .map((tree) => llms(tree.source).index())
    .join('\n');

  return new Response(index);
}
