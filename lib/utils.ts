import { MangaData } from './types';

export function getMangaTitle(manga: MangaData): string {
  return manga.attributes.title.en ?? Object.values(manga.attributes.title)[0] ?? 'No Title';
}

export function getCoverUrl(manga: MangaData): string | null {
  const coverRel = manga.relationships.find(r => r.type === 'cover_art');
  if (!coverRel?.attributes?.fileName) return null;
  return `https://uploads.mangadex.org/covers/${manga.id}/${coverRel.attributes.fileName}.256.jpg`;
}

export function getDescription(manga: MangaData): string {
  return manga.attributes.description.en ?? Object.values(manga.attributes.description)[0] ?? '';
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Baru saja';
  if (diffMins < 60) return `${diffMins} menit lalu`;
  if (diffHours < 24) return `${diffHours} jam lalu`;
  if (diffDays < 7) return `${diffDays} hari lalu`;
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function debounce<T extends (...args: any[]) => any>(fn: T, delay: number): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}
