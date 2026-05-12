import { MangaListResponse, MangaFeedResponse, AtHomeResponse } from './types';

const BASE_URL = 'https://api.mangadex.org';

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function fetchAPI<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      next: { revalidate: options?.cache ? undefined : 0 }, // handle cache per use case
    });

    if (!res.ok) {
      if (res.status === 429) throw new ApiError('Terlalu banyak permintaan. Tunggu beberapa saat.', 429);
      if (res.status === 404) throw new ApiError('Data tidak ditemukan.', 404);
      if (res.status >= 500) throw new ApiError('Server sedang gangguan. Silakan coba lagi nanti.', 500);
      throw new ApiError(`Kesalahan API: ${res.status}`, res.status);
    }

    return await res.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new Error('Koneksi internet bermasalah. Periksa koneksi Anda.');
  }
}

// -------- Manga Endpoints --------
export async function getTrendingManga(): Promise<MangaListResponse> {
  return fetchAPI<MangaListResponse>(
    `${BASE_URL}/manga?limit=12&includes[]=cover_art&includes[]=author&order[followedCount]=desc&contentRating[]=safe&contentRating[]=suggestive`,
    { next: { revalidate: 3600 } }
  );
}

export async function getLatestManga(): Promise<MangaListResponse> {
  return fetchAPI<MangaListResponse>(
    `${BASE_URL}/manga?limit=12&includes[]=cover_art&order[latestUploadedChapter]=desc&contentRating[]=safe`,
    { next: { revalidate: 1800 } }
  );
}

export async function getMangaById(id: string): Promise<{ data: MangaListResponse['data'][0] }> {
  return fetchAPI(
    `${BASE_URL}/manga/${id}?includes[]=cover_art&includes[]=author&includes[]=artist`,
    { next: { revalidate: 3600 } }
  );
}

export async function getMangaFeed(mangaId: string, limit = 50, offset = 0, translatedLanguage = ['en', 'id']): Promise<MangaFeedResponse> {
  const langParams = translatedLanguage.map(l => `translatedLanguage[]=${l}`).join('&');
  return fetchAPI<MangaFeedResponse>(
    `${BASE_URL}/manga/${mangaId}/feed?${langParams}&order[chapter]=desc&limit=${limit}&offset=${offset}&includes[]=scanlation_group`,
    { next: { revalidate: 1800 } }
  );
}

export async function searchManga(query: string, limit = 10, offset = 0): Promise<MangaListResponse> {
  return fetchAPI<MangaListResponse>(
    `${BASE_URL}/manga?title=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}&includes[]=cover_art&contentRating[]=safe&contentRating[]=suggestive`,
    { cache: 'no-store' } // search should be fresh
  );
}

// -------- Chapter & Reading --------
export async function getChapterImages(chapterId: string): Promise<AtHomeResponse> {
  return fetchAPI<AtHomeResponse>(
    `${BASE_URL}/at-home/server/${chapterId}`,
    { next: { revalidate: 3600 } }
  );
}
