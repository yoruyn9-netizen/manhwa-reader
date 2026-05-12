import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ReaderSettings, BookmarkEntry, HistoryEntry } from '@/lib/types';

interface UIState {
  activePanel: 'none' | 'search' | 'bookmark' | 'genre' | 'profile';
  isOpen: boolean;
  theme: 'dark' | 'light';
  readerSettings: ReaderSettings;
  bookmarks: BookmarkEntry[];
  history: HistoryEntry[];
  recentSearches: string[];

  openPanel: (name: UIState['activePanel']) => void;
  closePanel: () => void;
  toggleTheme: () => void;
  updateReaderSettings: (settings: Partial<ReaderSettings>) => void;

  addBookmark: (entry: BookmarkEntry) => void;
  removeBookmark: (mangaId: string) => void;
  updateBookmarkProgress: (mangaId: string, chapterId: string, chapterNum: string, progress: number) => void;

  addHistory: (entry: HistoryEntry) => void;
  clearHistory: () => void;

  addRecentSearch: (query: string) => void;
  removeRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      activePanel: 'none',
      isOpen: false,
      theme: 'dark',
      readerSettings: {
        direction: 'vertical',
        fitMode: 'fit',
        autoScroll: false,
      },
      bookmarks: [],
      history: [],
      recentSearches: [],

      openPanel: (name) => set({ activePanel: name, isOpen: true }),
      closePanel: () => set({ isOpen: false, activePanel: 'none' }),
      toggleTheme: () => set(state => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      updateReaderSettings: (settings) =>
        set(state => ({
          readerSettings: { ...state.readerSettings, ...settings },
        })),

      addBookmark: (entry) => {
        const exists = get().bookmarks.find(b => b.mangaId === entry.mangaId);
        if (!exists) {
          set(state => ({ bookmarks: [...state.bookmarks, entry] }));
        }
      },
      removeBookmark: (mangaId) =>
        set(state => ({ bookmarks: state.bookmarks.filter(b => b.mangaId !== mangaId) })),

      updateBookmarkProgress: (mangaId, chapterId, chapterNum, progress) =>
        set(state => ({
          bookmarks: state.bookmarks.map(b =>
            b.mangaId === mangaId
              ? { ...b, lastChapterId: chapterId, lastChapterNum: chapterNum, progress, timestamp: Date.now() }
              : b
          ),
        })),

      addHistory: (entry) => {
        set(state => {
          const filtered = state.history.filter(h => h.chapterId !== entry.chapterId);
          return { history: [entry, ...filtered].slice(0, 100) };
        });
      },
      clearHistory: () => set({ history: [] }),

      addRecentSearch: (query) =>
        set(state => ({
          recentSearches: [query, ...state.recentSearches.filter(s => s !== query)].slice(0, 5),
        })),
      removeRecentSearch: (query) =>
        set(state => ({
          recentSearches: state.recentSearches.filter(s => s !== query),
        })),
      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: 'manhwa-ui-storage',
      partialize: (state) => ({
        theme: state.theme,
        readerSettings: state.readerSettings,
        bookmarks: state.bookmarks,
        history: state.history,
        recentSearches: state.recentSearches,
      }),
    }
  )
);
