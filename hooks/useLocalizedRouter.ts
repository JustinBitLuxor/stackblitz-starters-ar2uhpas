'use client';

import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { useCallback } from 'react';

export function useLocalizedRouter() {
  const router = useRouter();
  const locale = useLocale();

  const push = useCallback((path: string) => {
    // If path already starts with locale, use as-is
    if (path.startsWith(`/${locale}/`)) {
      router.push(path);
    } else if (path.startsWith('/')) {
      // Add locale prefix to absolute paths
      router.push(`/${locale}${path}`);
    } else {
      // Relative paths, add locale prefix
      router.push(`/${locale}/${path}`);
    }
  }, [router, locale]);

  const replace = useCallback((path: string) => {
    if (path.startsWith(`/${locale}/`)) {
      router.replace(path);
    } else if (path.startsWith('/')) {
      router.replace(`/${locale}${path}`);
    } else {
      router.replace(`/${locale}/${path}`);
    }
  }, [router, locale]);

  return {
    ...router,
    push,
    replace,
    locale
  };
}
