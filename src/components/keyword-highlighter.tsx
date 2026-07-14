/**
 * 搜索关键词高亮器组件。
 *
 * 从 sessionStorage 读取搜索词，在文档内容中匹配并高亮显示。
 * 使用 Web Animations API 实现闪烁动画，自动滚动到首个匹配位置，
 * 并在动画结束后清理临时 DOM 节点。
 */
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { SEARCH_QUERY_KEY } from './search-dialog';

export function KeywordHighlighter() {
  const pathname = usePathname();

  useEffect(() => {
    const query = sessionStorage.getItem(SEARCH_QUERY_KEY);
    if (!query) return;
    // Only flash once per navigation.
    sessionStorage.removeItem(SEARCH_QUERY_KEY);

    const term = query.trim();
    if (!term) return;

    const root =
      document.querySelector('article') ??
      document.querySelector('main') ??
      document.body;

    const lowerTerm = term.toLowerCase();

    // Collect matching text nodes first (mutating during walk breaks it).
    const targets: Text[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('code, pre, script, style, mark'))
          return NodeFilter.FILTER_REJECT;
        const value = node.nodeValue ?? '';
        if (!value.toLowerCase().includes(lowerTerm))
          return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    let n: Node | null;
    while ((n = walker.nextNode())) targets.push(n as Text);

    let first: HTMLElement | null = null;
    const created: HTMLElement[] = [];

    for (const textNode of targets) {
      const parent = textNode.parentNode;
      if (!parent) continue;

      const text = textNode.nodeValue ?? '';
      const lower = text.toLowerCase();
      const frag = document.createDocumentFragment();
      let last = 0;
      let idx = lower.indexOf(lowerTerm);

      while (idx !== -1) {
        if (idx > last)
          frag.appendChild(document.createTextNode(text.slice(last, idx)));
        const mark = document.createElement('mark');
        mark.className = 'search-flash';
        mark.textContent = text.slice(idx, idx + term.length);
        frag.appendChild(mark);
        if (!first) first = mark;
        created.push(mark);
        last = idx + term.length;
        idx = lower.indexOf(lowerTerm, last);
      }

      if (last < text.length)
        frag.appendChild(document.createTextNode(text.slice(last)));
      parent.replaceChild(frag, textNode);
    }

    if (created.length === 0) return;

    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Web Animations API is NOT disabled by `prefers-reduced-motion`,
    // unlike CSS `animation`. Flash a few times, then remove the marks.
    for (const mark of created) {
      const animation = mark.animate(
        [
          { backgroundColor: 'rgba(250, 204, 21, 0)' },
          { backgroundColor: 'rgba(250, 204, 21, 0.75)' },
          { backgroundColor: 'rgba(250, 204, 21, 0)' },
        ],
        { duration: 650, iterations: 3, easing: 'ease-in-out' },
      );

      animation.onfinish = () => {
        const parent = mark.parentNode;
        if (parent)
          parent.replaceChild(
            document.createTextNode(mark.textContent ?? ''),
            mark,
          );
      };
    }
  }, [pathname]);

  return null;
}
