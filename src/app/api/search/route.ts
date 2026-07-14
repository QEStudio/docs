import { docTrees, treeNames } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';
import type { SortedResult } from 'fumadocs-core/search';
import { createTokenizer } from '@orama/tokenizers/mandarin';
import { stopwords as mandarinStopwords } from '@orama/stopwords/mandarin';

/**
 * Chinese isn't part of Orama's built-in `language` list, so we plug in the
 * Mandarin tokenizer (with Chinese stop words) instead of `language: 'chinese'`.
 */
const tokenizer = createTokenizer({
  language: 'mandarin',
  stopWords: mandarinStopwords,
});

/**
 * One Orama search server per documentation tree.
 *
 * Each tree's `source` is a real fumadocs `LoaderOutput` (it exposes both
 * `getPages()` and `getPageTree()`), so indexing and breadcrumb generation work
 * correctly. We keep them separate and merge their results at query time, which
 * lets a single `/api/search` request search across every tree at once.
 */
const servers = treeNames.map((name) =>
  createFromSource(docTrees[name].source, {
    components: { tokenizer },
    // Chinese content is tokenized per-character/word, so relax the fuzzy
    // matching thresholds to keep short CJK queries useful.
    search: { threshold: 0, tolerance: 0 },
  }),
);

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const query = url.searchParams.get('query');
  if (!query) return Response.json([] satisfies SortedResult[]);

  const limitParam = Number(url.searchParams.get('limit'));
  const limit =
    Number.isInteger(limitParam) && limitParam > 0 ? limitParam : undefined;
  const tag = url.searchParams.get('tag')?.split(',');
  const locale = url.searchParams.get('locale');

  const grouped = await Promise.all(
    servers.map((server) => server.search(query, { tag, locale, limit })),
  );

  return Response.json(mergeResults(grouped, limit) satisfies SortedResult[]);
}

/**
 * Interleave per-tree result lists round-robin instead of concatenating them.
 *
 * Each tree is ranked independently, so a plain concat + slice would let the
 * first tree (alphabetically `awareness`) monopolize a capped result set. Taking
 * one result from each tree in turn keeps every tree represented while still
 * honouring each tree's own ranking.
 */
function mergeResults(
  grouped: SortedResult[][],
  limit?: number,
): SortedResult[] {
  const merged: SortedResult[] = [];
  const max = grouped.reduce((acc, list) => Math.max(acc, list.length), 0);

  for (let i = 0; i < max; i++) {
    for (const list of grouped) {
      if (i >= list.length) continue;
      merged.push(list[i]);
      if (limit && merged.length >= limit) return merged;
    }
  }

  return merged;
}
