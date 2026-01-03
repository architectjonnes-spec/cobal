'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Tv, Search, Bookmark, Film, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { useAuth } from '@/context/auth-context';

export function BottomNav() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const { user } = useAuth();

  let navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Movies', href: '/movies', icon: Film },
    { name: 'TV Shows', href: '/tv', icon: Tv },
    { name: 'Search', href: '/search', icon: Search },
  ];

  if (user) {
    navLinks.push({ name: 'My List', href: '/my-list', icon: Bookmark });
  } else {
    navLinks.push({ name: 'Login', href: '/login', icon: User });
  }
  
  const hideBottomNav = pathname === '/login' || pathname === '/signup';


  if (!isMobile || hideBottomNav) {
    return null;
  }
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-sm md:hidden">
      <div className="flex h-16 items-center justify-around">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex flex-col items-center justify-center gap-1 p-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary w-1/5',
              (pathname === link.href || (link.href === '/movies' && pathname.startsWith('/movie'))) && 'text-primary'
            )}
          >
            <link.icon className="h-6 w-6" />
            <span className="text-center">{link.name}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
