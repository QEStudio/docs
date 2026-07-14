import { redirect } from 'next/navigation';
import { defaultTree, docsRoute } from '@/lib/source';

export default function DocsIndex() {
  redirect(`${docsRoute}/${defaultTree}`);
}
