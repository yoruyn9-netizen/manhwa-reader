import { MangaData } from '@/lib/types';
import { getCoverUrl, getMangaTitle, formatDate } from '@/lib/utils';
import Link from 'next/link';
import { BookmarkIcon } from '@heroicons/react/24/outline'; // you may use any icon lib

export default function MangaCard({ manga }: { manga: MangaData }) {
  const cover = getCoverUrl(manga);
  const title = getMangaTitle(manga);
  const lastChapter = manga.attributes.lastChapter || 'N/A';

  return (
    <Link href={`/series/${manga.id}`}>
      <div className="group relative bg-surface rounded-xl overflow-hidden shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-glow">
        <div className="aspect-[3/4] relative overflow-hidden">
          {cover ? (
            <img
              src={cover}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-500">No Cover</div>
          )}
          {/* Badge HOT jika trending bisa ditambahkan berdasarkan data */}
          {lastChapter && (
            <span className="absolute top-2 right-2 bg-accent/80 backdrop-blur-sm text-xs px-2 py-0.5 rounded-md font-medium">
              Ch. {lastChapter}
            </span>
          )}
        </div>
        <div className="p-3">
          <h3 className="font-semibold text-sm text-text-primary line-clamp-2 mb-1">{title}</h3>
          <p className="text-xs text-text-secondary">{formatDate(manga.attributes.updatedAt)}</p>
        </div>
      </div>
    </Link>
  );
}
