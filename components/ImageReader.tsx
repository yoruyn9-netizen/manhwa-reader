'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import { useUIStore } from '@/store/ui';

export default function ImageReader({ images }: { images: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});
  const settings = useUIStore(state => state.readerSettings);

  const handleImageLoad = (index: number) => {
    setLoaded(prev => ({ ...prev, [index]: true }));
  };

  return (
    <div
      ref={containerRef}
      className={`h-full overflow-y-auto ${settings.direction === 'vertical' ? '' : 'flex flex-row overflow-x-auto'}`}
      style={{ scrollSnapType: settings.direction === 'vertical' ? 'y mandatory' : 'x mandatory' }}
    >
      {images.map((url, idx) => (
        <div
          key={idx}
          className={`${settings.direction === 'vertical' ? 'snap-start min-h-screen' : 'snap-center min-w-full'} flex items-center justify-center bg-black`}
        >
          <img
            src={url}
            alt={`page ${idx+1}`}
            className={`max-w-full max-h-full object-contain ${settings.fitMode === 'original' ? 'h-auto w-auto' : 'w-full h-auto'}`}
            onLoad={() => handleImageLoad(idx)}
            loading="lazy"
          />
          {!loaded[idx] && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="w-8 h-8 border-4 border-accent-light border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
