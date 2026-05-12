'use client';

import { useState, useEffect, useCallback } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { searchManga } from '@/lib/api';
import { useUIStore } from '@/store/ui';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import MangaCard from '@/components/MangaCard';
import { debounce } from '@/lib/utils';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const recentSearches = useUIStore(state => state.recentSearches);
  const addRecentSearch = useUIStore(state => state.addRecentSearch);
  const removeRecentSearch = useUIStore(state => state.removeRecentSearch);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ['search', query],
    queryFn: ({ pageParam = 0 }) => searchManga(query, 10, pageParam),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.offset + lastPage.data.length < lastPage.total) {
        return lastPage.offset + lastPage.limit;
      }
      return undefined;
    },
    initialPageParam: 0,
    enabled: query.length > 0,
  });

  const debouncedSearch = useCallback(
    debounce((val: string) => {
      if (val.trim()) addRecentSearch(val.trim());
    }, 300),
    [addRecentSearch]
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="relative mb-6">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
        <input
          type="text"
          placeholder="Cari judul manga..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-surface border border-border text-text-primary rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-accent-light transition-colors"
        />
        {query && (
          <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
            <XMarkIcon className="w-5 h-5 text-text-secondary" />
          </button>
        )}
      </div>

      {/* Recent Searches */}
      {!query && recentSearches.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm text-text-secondary mb-2">Pencarian Terakhir</h3>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map(term => (
              <span key={term} className="flex items-center gap-1 bg-surface border border-border rounded-full px-3 py-1 text-sm">
                <button onClick={() => setQuery(term)}>{term}</button>
                <button onClick={() => removeRecentSearch(term)} className="text-text-secondary hover:text-red-400">
                  <XMarkIcon className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Array.from({length: 6}).map((_, i) => <div key={i} className="aspect-[3/4] skeleton rounded-xl" />)}
        </div>
      ) : (
        <>
          {data && data.pages[0].data.length === 0 && (
            <div className="text-center text-text-secondary mt-10">
              Tidak ada hasil untuk &quot;{query}&quot;
            </div>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {data?.pages.map((page) =>
              page.data.map(manga => <MangaCard key={manga.id} manga={manga} />)
            )}
          </div>
          {hasNextPage && (
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="w-full mt-6 py-3 text-center text-accent-light"
            >
              {isFetchingNextPage ? 'Memuat...' : 'Muat lebih banyak'}
            </button>
          )}
        </>
      )}
    </div>
  );
}
