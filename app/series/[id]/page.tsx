'use client';

import { useQuery } from '@tanstack/react-query';
import { getMangaById, getMangaFeed } from '@/lib/api';
import { useParams } from 'next/navigation';
import { getCoverUrl, getMangaTitle, getDescription } from '@/lib/utils';
import ChapterList from '@/components/ChapterList';
import Skeleton from '@/components/Skeleton';
import { useState } from 'react';

export default function SeriesDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: mangaRes, isLoading, error } = useQuery({
    queryKey: ['manga', id],
    queryFn: () => getMangaById(id),
  });
  const [showFull, setShowFull] = useState(false);

  if (isLoading) return <div className="p-6"><Skeleton type="detail" /></div>;
  if (error || !mangaRes?.data) return (
    <div className="flex flex-col items-center justify-center h-64">
      <p className="text-red-400">Manga tidak ditemukan.</p>
    </div>
  );

  const manga = mangaRes.data;
  const title = getMangaTitle(manga);
  const cover = getCoverUrl(manga);
  const desc = getDescription(manga);
  const status = manga.attributes.status;
  const tags = manga.attributes.tags.filter(t => t.attributes.group === 'genre').slice(0, 5);

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="w-48 flex-shrink-0 mx-auto sm:mx-0">
          {cover ? (
            <img src={cover} alt={title} className="w-full rounded-xl shadow-card" />
          ) : (
            <div className="w-full aspect-[3/4] bg-gray-800 rounded-xl" />
          )}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
          <p className="text-text-secondary mt-1">
            Status: <span className={`capitalize ${status === 'ongoing' ? 'text-green-400' : 'text-yellow-400'}`}>{status}</span>
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            {tags.map(tag => (
              <span key={tag.id} className="text-xs bg-surface border border-border rounded-full px-3 py-1 text-text-secondary">
                {tag.attributes.name.en}
              </span>
            ))}
          </div>
          <div className="mt-4">
            <p className={`text-sm text-text-secondary ${!showFull && 'line-clamp-4'}`}>
              {desc || 'Tidak ada deskripsi.'}
            </p>
            {desc && desc.length > 200 && (
              <button onClick={() => setShowFull(!showFull)} className="text-accent-light text-sm mt-1">
                {showFull ? 'Read less' : 'Read more'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Chapter List */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-text-primary mb-4">Daftar Chapter</h2>
        <ChapterList mangaId={id} />
      </div>
    </div>
  );
}
