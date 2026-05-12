import { Suspense } from 'react';
import HomeContent from '@/components/HomeContent';
import Skeleton from '@/components/Skeleton';

export default function HomePage() {
  return (
    <Suspense fallback={<Skeleton type="hero" />}>
      <HomeContent />
    </Suspense>
  );
}
