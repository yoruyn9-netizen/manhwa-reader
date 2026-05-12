export interface MangaData {
  id: string;
  type: string;
  attributes: {
    title: Record<string, string>;
    description: Record<string, string>;
    status: 'ongoing' | 'completed' | 'hiatus' | 'cancelled';
    year?: number;
    contentRating: string;
    tags: { id: string; type: string; attributes: { name: Record<string, string>; group: string } }[];
    createdAt: string;
    updatedAt: string;
  };
  relationships: {
    id: string;
    type: string;
    attributes?: {
      fileName?: string;
    };
  }[];
}

export interface ChapterData {
  id: string;
  type: string;
  attributes: {
    title?: string;
    chapter: string;
    translatedLanguage: string;
    pages: number;
    publishAt: string;
    readableAt: string;
    createdAt: string;
    updatedAt: string;
  };
  relationships: {
    id: string;
    type: string;
  }[];
}

export interface AtHomeResponse {
  baseUrl: string;
  chapter: {
    hash: string;
    data: string[];
    dataSaver: string[];
  };
}

export interface MangaFeedResponse {
  data: ChapterData[];
  total: number;
  limit: number;
  offset: number;
}

export interface MangaListResponse {
  data: MangaData[];
  total: number;
  limit: number;
  offset: number;
}

export interface CoverArt {
  id: string;
  type: string;
  attributes: {
    fileName: string;
  };
}

export interface BookmarkEntry {
  mangaId: string;
  title: string;
  coverUrl: string;
  lastChapterId: string;
  lastChapterNum: string;
  progress: number; // 0-100
  timestamp: number;
}

export interface HistoryEntry {
  chapterId: string;
  mangaId: string;
  mangaTitle: string;
  pageNum: number;
  timestamp: number;
}

export interface ReaderSettings {
  direction: 'vertical' | 'rtl' | 'ltr';
  fitMode: 'fit' | 'original' | 'stretch';
  autoScroll: boolean;
}
