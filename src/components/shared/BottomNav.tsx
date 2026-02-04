"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, MessageSquare, Search, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { href: '/home', icon: Heart, label: 'Discover' },
  { href: '/matches', icon: MessageSquare, label: 'Matches' },
  { href: '/find-match', icon: Search, label: 'Search' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav({ totalUnreadCount }: { totalUnreadCount: number }) {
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
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t h-12 z-50">
      <nav className="grid h-full grid-cols-4 items-center max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = isNavItemActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex items-center justify-center h-full text-muted-foreground hover:text-primary transition-colors"
            >
              <item.icon
                className={cn('h-6 w-6', isActive ? 'text-primary' : '')}
              />
              {item.href === '/matches' && totalUnreadCount > 0 && (
                 <Badge className="absolute top-1.5 right-6 h-5 w-5 p-0 flex items-center justify-center text-xs">
                    {totalUnreadCount > 9 ? '9+' : totalUnreadCount}
                 </Badge>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
