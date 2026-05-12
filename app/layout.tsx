import type { Metadata, Viewport } from 'next';
import './globals.css';
import Providers from './providers';
import BottomNav from '@/components/BottomNav';
import BottomSheet from '@/components/BottomSheet';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ManhwaReader',
  description: 'Platform baca manhwa modern dengan integrasi MangaDex',
  manifest: '/manifest.json',
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="dark">
      <body className={`${inter.className} bg-background min-h-screen flex flex-col pb-16`}>
        <Providers>
          <main className="flex-1 relative">{children}</main>
          <BottomNav />
          <BottomSheet />
        </Providers>
      </body>
    </html>
  );
}
