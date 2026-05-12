'use client';

import { useUIStore } from '@/store/ui';
import { useEffect, useRef } from 'react';
import { XMarkIcon, MagnifyingGlassIcon, BookmarkIcon, ClockIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function BottomSheet() {
  const activePanel = useUIStore(state => state.activePanel);
  const isOpen = useUIStore(state => state.isOpen);
  const closePanel = useUIStore(state => state.closePanel);
  const sheetRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  const bookmarks = useUIStore(state => state.bookmarks);
  const removeBookmark = useUIStore(state => state.removeBookmark);

  // Close on backdrop click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (backdropRef.current && e.target === backdropRef.current) {
        closePanel();
      }
    };
    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [isOpen, closePanel]);

  if (!isOpen) return null;

  const panelContent = () => {
    switch (activePanel) {
      case 'search':
        return (
          <div className="p-4">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <input
                type="text"
                placeholder="Cari manga..."
                className="w-full bg-surface border border-border rounded-xl pl-10 pr-4 py-3 text-text-primary focus:outline-none focus:border-accent"
              />
            </div>
          </div>
        );
      case 'bookmark':
        return (
          <div className="p-4 max-h-[60vh] overflow-y-auto">
            {bookmarks.length === 0 ? (
              <div className="text-center text-text-secondary py-10">
                Belum ada bookmark.
              </div>
            ) : (
              bookmarks.map(bm => (
                <div key={bm.mangaId} className="flex items-center gap-3 py-3 border-b border-border">
                  <img src={bm.coverUrl} alt={bm.title} className="w-12 h-16 object-cover rounded" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{bm.title}</p>
                    <p className="text-xs text-text-secondary">Last: Ch. {bm.lastChapterNum}</p>
                    <div className="w-full bg-gray-800 h-1 rounded mt-1">
                      <div className="bg-accent h-1 rounded" style={{ width: `${bm.progress}%` }} />
                    </div>
                  </div>
                  <button onClick={() => removeBookmark(bm.mangaId)}>
                    <TrashIcon className="w-5 h-5 text-text-secondary hover:text-red-400" />
                  </button>
                </div>
              ))
            )}
          </div>
        );
      case 'genre': // Simplified genre panel; you can connect to search filter
        return (
          <div className="p-4 grid grid-cols-2 gap-3">
            {['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'Sci-Fi'].map(g => (
              <label key={g} className="flex items-center gap-2 text-text-secondary">
                <input type="checkbox" className="accent-accent" /> {g}
              </label>
            ))}
            <button className="col-span-2 mt-4 bg-accent text-white py-2 rounded-lg">Terapkan Filter</button>
          </div>
        );
      case 'profile':
        return (
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent-light font-bold text-lg">
                Y
              </div>
              <div>
                <p className="font-semibold text-text-primary">Yan</p>
                <p className="text-xs text-text-secondary">Member</p>
              </div>
            </div>
            <div className="space-y-2">
              {['Settings', 'Reading History', 'Theme Toggle', 'Logout'].map(menu => (
                <button key={menu} className="flex items-center justify-between w-full py-3 text-text-primary hover:bg-white/5 px-2 rounded-lg">
                  <span>{menu}</span>
                  <span className="text-text-secondary">›</span>
                </button>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div ref={backdropRef} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity" />
      {/* Sheet */}
      <div
        ref={sheetRef}
        className="fixed bottom-0 left-0 right-0 bg-glass backdrop-blur-3xl border-t border-border rounded-t-3xl z-50 transform transition-transform duration-400 ease-out"
        style={{ transform: 'translateY(0)' }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-12 h-1.5 rounded-full bg-gray-600" />
        </div>
        <div className="flex justify-between items-center px-4 pb-2">
          <h3 className="font-semibold text-text-primary capitalize">{activePanel}</h3>
          <button onClick={closePanel}>
            <XMarkIcon className="w-6 h-6 text-text-secondary" />
          </button>
        </div>
        <div className="overflow-y-auto" style={{ maxHeight: '60vh' }}>
          {panelContent()}
        </div>
      </div>
    </>
  );
}
