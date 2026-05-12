'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { getMangaFeed } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { formatDate } from '@/lib/utils';
import { useUIStore } from '@/store/ui';

export default function ChapterList({ mangaId }: { mangaId: string }) {
  const router = useRouter();
  const addHistory = useUIStore(state => state.addHistory);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
    queryKey: ['manga-feed', mangaId],
    queryFn: ({ pageParam = 0 }) => getMangaFeed(mangaId, 50, pageParam),
    getNextPageParam: (lastPage) => {
      if (lastPage.offset + lastPage.data.length < lastPage.total) {
        return lastPage.offset + lastPage.limit;
      }
      return undefined;
    },
    initialPageParam: 0,
  });

  if (isLoading) return <div className="space-y-2">Loading chapters...</div>;
  if (error) return <p className="text-red-400">Gagal memuat chapter.</p>;

  const allChapters = data?.pages.flatMap(p => p.data) || [];

  return (
    <div className="space-y-2">
      {allChapters.map(chapter => (
        <button
          key={chapter.id}
          onClick={() => {
            addHistory({
              chapterId: chapter.id,
              mangaId,
              mangaTitle: '', // you can pass title if you want
              pageNum: 0,
              timestamp: Date.now(),
            });
            router.push(`/reader/${chapter.id}`);
          }}
          className="w-full text-left bg-surface hover:bg-white/5 p-4 rounded-lg flex justify-between items-center transition-colors border border-border"
        >
          <div>
            <span className="font-medium text-text-primary">
              Ch. {chapter.attributes.chapter}
            </span>
            {chapter.attributes.title && (
              <span className="text-text-secondary text-sm ml-2">- {chapter.attributes.title}</span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-xs px-2 py-1 rounded ${chapter.attributes.translatedLanguage === 'en' ? 'bg-blue-900/50 text-blue-300' : 'bg-red-900/50 text-red-300'}`}>
              {chapter.attributes.translatedLanguage.toUpperCase()}
            </span>
            <span className="text-xs text-text-secondary">{formatDate(chapter.attributes.readableAt)}</span>
          </div>
        </button>
      ))}
      {hasNextPage && (
        <button
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          className="w-full py-3 text-center text-accent-light hover:underline mt-4"
        >
          {isFetchingNextPage ? 'Memuat...' : 'Muat Lebih Banyak'}
        </button>
      )}
    </div>
  );
}
