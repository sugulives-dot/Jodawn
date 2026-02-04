"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, MessageSquare, Search, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/home', icon: Heart, label: 'Discover' },
  { href: '/matches', icon: MessageSquare, label: 'Matches' },
  { href: '/find-match', icon: Search, label: 'Search' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
  const pathname = usePathname();

  const isNavItemActive = (href: string) => {
    // Exact match for home
    if (href === '/home') return pathname === href;
    // Special case for chat, should highlight matches
    if (href === '/matches' && pathname.startsWith('/chat')) return true;
    // Prefix match for others
    return pathname.startsWith(href);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t h-14 z-50">
      <nav className="grid h-full grid-cols-4 items-center max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = isNavItemActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-center h-full text-muted-foreground hover:text-primary transition-colors"
            >
              <item.icon
                className={cn('h-6 w-6', isActive ? 'text-primary' : '')}
              />
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
