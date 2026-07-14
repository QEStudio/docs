/**
 * 自定义搜索对话框组件。
 *
 * 对 fumadocs-ui 默认搜索对话框进行包装，
 * 在选择搜索结果时将搜索词持久化到 sessionStorage，供 KeywordHighlighter 使用。
 */
'use client';

import type { ComponentType } from 'react';
import DefaultSearchDialog from 'fumadocs-ui/components/dialog/search-default';
import type { DefaultSearchDialogProps } from 'fumadocs-ui/components/dialog/search-default';

export const SEARCH_QUERY_KEY = 'fd-search-query';

// `DefaultSearchDialog` forwards unknown props (incl. `onSelect`) to the inner
// `SearchDialog`, but its public type doesn't declare `onSelect`.
const Dialog = DefaultSearchDialog as ComponentType<
  DefaultSearchDialogProps & { onSelect?: (item: unknown) => void }
>;

export function CustomSearchDialog(props: DefaultSearchDialogProps) {
  return (
    <Dialog
      {...props}
      onSelect={() => {
        // The search input still exists in the DOM at selection time.
        const input = document.querySelector<HTMLInputElement>(
          '#fd-search-dialog-content input',
        );
        const query = input?.value?.trim();
        if (query) sessionStorage.setItem(SEARCH_QUERY_KEY, query);
      }}
    />
  );
}
