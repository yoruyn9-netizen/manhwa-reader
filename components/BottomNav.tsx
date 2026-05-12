'use client';

import { HomeIcon, MagnifyingGlassIcon, BookmarkIcon, Squares2X2Icon, UserIcon } from '@heroicons/react/24/outline';
import { useUIStore } from '@/store/ui';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
  { name: 'home', label: 'Home', icon: HomeIcon, path: '/' },
  { name: 'search', label: 'Search', icon: MagnifyingGlassIcon, action: 'search' },
  { name: 'bookmark', label: 'Bookmark', icon: BookmarkIcon, action: 'bookmark' },
  { name: 'genre', label: 'Genre', icon: Squares2X2Icon, action: 'genre' },
  { name: 'profile', label: 'Profile', icon: UserIcon, action: 'profile' },
] as const;

export default function BottomNav() {
  const activePanel = useUIStore(state => state.activePanel);
  const openPanel = useUIStore(state => state.openPanel);
  const closePanel = useUIStore(state => state.closePanel);
  const pathname = usePathname();
  const router = useRouter();

  const handlePress = (item: typeof navItems[number]) => {
    if ('path' in item) {
      closePanel();
      router.push(item.path);
    } else {
      openPanel(item.action);
    }
  };

  // Determine active state based on pathname or panel
  const getActive = (item: typeof navItems[number]) => {
    if (item.name === 'home') return pathname === '/';
    return activePanel === item.action;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-glass backdrop-blur-3xl border-t border-border z-50" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className="max-w-lg mx-auto flex justify-around items-center h-16 px-4">
        {navItems.map(item => (
          <button
            key={item.name}
            onClick={() => handlePress(item)}
            className={`flex flex-col items-center justify-center gap-1 min-w-[44px] min-h-[44px] transition-all ${
              getActive(item)
                ? 'text-accent-light drop-shadow-glow scale-110'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-[10px] font-medium leading-none">{item.label}</span>
            {getActive(item) && <span className="absolute bottom-0 w-8 h-0.5 bg-accent-light rounded-full blur-[2px]" />}
          </button>
        ))}
      </div>
    </nav>
  );
}
