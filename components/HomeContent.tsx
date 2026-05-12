'use client';

import { useQuery } from '@tanstack/react-query';
import { getTrendingManga, getLatestManga } from '@/lib/api';
import MangaCard from './MangaCard';
import { Swiper, SwiperSlide } from 'swiper/react'; // butuh install swiper
import 'swiper/css';
import { Autoplay, Pagination } from 'swiper/modules';
import { getCoverUrl, getMangaTitle, getDescription } from '@/lib/utils';
import Link from 'next/link';
import { useUIStore } from '@/store/ui';
import Skeleton from './Skeleton';

export default function HomeContent() {
  const { data: trending, isLoading: trendLoading, error: trendError } = useQuery({
    queryKey: ['trending'],
    queryFn: getTrendingManga,
  });

  const { data: latest, isLoading: latestLoading } = useQuery({
    queryKey: ['latest'],
    queryFn: getLatestManga,
  });

  const openSearch = useUIStore(state => state.openPanel);

  if (trendError) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <p className="text-red-400">Gagal memuat data trending.</p>
        <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-accent rounded-lg">
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Hero Slider */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-text-primary">🔥 Trending</h2>
        {trendLoading ? (
          <Skeleton type="hero" />
        ) : (
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={16}
            slidesPerView={1.1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="w-full"
          >
            {trending?.data.slice(0, 5).map((manga, idx) => {
              const cover = getCoverUrl(manga);
              const title = getMangaTitle(manga);
              const desc = getDescription(manga).substring(0, 120) + (getDescription(manga).length > 120 ? '...' : '');
              return (
                <SwiperSlide key={manga.id}>
                  <Link href={`/series/${manga.id}`}>
                    <div className="relative rounded-2xl overflow-hidden shadow-card bg-surface h-80 group cursor-pointer">
                      {cover && (
                        <img src={cover} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-300" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <span className="bg-accent text-white text-xs font-bold px-2 py-1 rounded-full">#{idx+1}</span>
                        <h3 className="text-white font-bold text-lg mt-2">{title}</h3>
                        <p className="text-text-secondary text-sm line-clamp-2 mt-1">{desc}</p>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              );
            })}
          </Swiper>
        )}
      </section>

      {/* Latest Updates Grid */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-text-primary">📚 Update Terbaru</h2>
        {latestLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} type="card" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {latest?.data.map(manga => (
              <MangaCard key={manga.id} manga={manga} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}