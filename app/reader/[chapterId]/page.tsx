'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { getChapterImages } from '@/lib/api';
import ImageReader from '@/components/ImageReader';
import { useUIStore } from '@/store/ui';
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/solid';

export default function ReaderPage() {
  const { chapterId } = useParams<{ chapterId: string }>();
  const router = useRouter();
  const settings = useUIStore(state => state.readerSettings);
  const updateSettings = useUIStore(state => state.updateReaderSettings);
  const addHistory = useUIStore(state => state.addHistory);

  const { data, isLoading, error } = useQuery({
    queryKey: ['chapter-images', chapterId],
    queryFn: () => getChapterImages(chapterId),
  });

  if (isLoading) return <div className="h-screen bg-background flex items-center justify-center"><div className="animate-pulse text-accent-light">Memuat chapter...</div></div>;
  if (error || !data) return <div className="h-screen bg-background flex items-center justify-center text-red-400">Gagal memuat gambar chapter.</div>;

  const images = data.chapter.dataSaver.map(
    (img) => `${data.baseUrl}/data-saver/${data.chapter.hash}/${img}`
  );

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      {/* Header */}
      <div className="bg-glass backdrop-blur-3xl border-b border-border px-4 py-3 flex items-center justify-between">
        <button onClick={() => router.back()} className="text-text-primary p-2">
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <h2 className="text-sm font-medium text-text-primary">Chapter {chapterId.slice(0,8)}</h2>
        <div className="w-10" />
      </div>

      {/* Reader */}
      <div className="flex-1 overflow-hidden">
        <ImageReader images={images} />
      </div>

      {/* Footer Navigation */}
      <div className="bg-glass backdrop-blur-3xl border-t border-border px-4 py-3 flex justify-between">
        <button className="flex items-center gap-2 text-text-secondary hover:text-text-primary px-4 py-2 rounded-lg bg-surface">
          <ArrowLeftIcon className="w-5 h-5" /> Prev
        </button>
        <span className="text-text-secondary self-center text-xs">
          {settings.direction === 'vertical' ? 'Scroll' : settings.direction.toUpperCase()} • {settings.fitMode}
        </span>
        <button className="flex items-center gap-2 text-text-secondary hover:text-text-primary px-4 py-2 rounded-lg bg-surface">
          Next <ArrowRightIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
