
'use client';

import { usePathname } from 'next/navigation';
import { useIsMobile } from '@/hooks/use-mobile';
import BottomNav from '@/components/shared/BottomNav';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarMenuBadge } from '@/components/ui/sidebar';
import Link from 'next/link';
import { Heart, MessageSquare, Search, User as UserIcon } from 'lucide-react';
import { JodawnLogo } from './JodawnLogo';
import { useUser, useFirestore } from '@/firebase';
import { useTotalUnreadCount } from '@/firebase/hooks/useTotalUnreadCount';
import { cn, isNavItemActive } from '@/lib/utils';
import { useEffect } from 'react';
import { updateUserLastActive } from '@/firebase/firestore/user';

const navItems = [
  { href: '/home', icon: Heart, label: 'Home' },
  { href: '/find-match', icon: Search, label: 'Search' },
  { href: '/matches', icon: MessageSquare, label: 'Matches' },
  { href: '/profile', icon: UserIcon, label: 'Profile' },
];

const getPageTitle = (pathname: string) => {
    if (pathname.startsWith('/home')) return 'Home';
    if (pathname.startsWith('/find-match')) return 'Find a Match';
    if (pathname.startsWith('/matches')) return 'Matches';
    if (pathname.startsWith('/profile')) return 'Profile';
    return 'Jodawn';
}

const DesktopLayout = ({ children, pathname, totalUnreadCount }: { children: React.ReactNode, pathname: string, totalUnreadCount: number }) => {
    return (
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader>
                    <div className="flex items-center gap-2 p-2">
                        <JodawnLogo className="w-8 h-8" />
                        <span className="text-lg font-semibold group-data-[collapsible=icon]:hidden">Jodawn</span>
                    </div>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarMenu>
                        {navItems.map((item) => (
                            <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={isNavItemActive(pathname, item.href)}
                                    tooltip={item.label}
                                >
                                    <Link href={item.href} className="relative">
                                        <item.icon />
                                        <span>{item.label}</span>
                                        {item.href === '/matches' && totalUnreadCount > 0 && (
                                            <SidebarMenuBadge>{totalUnreadCount > 9 ? '9+' : totalUnreadCount}</SidebarMenuBadge>
                                        )}
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarContent>
            </Sidebar>
            <SidebarInset>
                {children}
            </SidebarInset>
        </SidebarProvider>
    );
};

const MobileLayout = ({ children, pathname, totalUnreadCount }: { children: React.ReactNode, pathname: string, totalUnreadCount: number }) => {
  const showGenericHeader = !pathname.startsWith('/profile/') && !pathname.startsWith('/chat/');
  return (
    <div className="min-h-screen bg-transparent">
      {showGenericHeader && (
       <header className="flex justify-between items-center p-4 bg-transparent border-b border-white/10 text-white sticky top-0 z-10">
            <div className="w-10"></div>
            <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">{getPageTitle(pathname)}</h1>
            <div className="w-10"></div>
        </header>
      )}
      <main className={cn("pb-14", showGenericHeader && "pt-4")}>{children}</main>
      <BottomNav totalUnreadCount={totalUnreadCount} />
    </div>
  );
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const { user: authUser, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const { totalUnreadCount } = useTotalUnreadCount(authUser?.uid);

  useEffect(() => {
    if (!authLoading && authUser?.uid && firestore) {
      updateUserLastActive(firestore, authUser.uid);
    }
  }, [authLoading, authUser, firestore, pathname]);

  const mainPages = ['/home', '/matches', '/find-match', '/profile', '/chat'];
  const isMainPage = mainPages.some(page => pathname.startsWith(page));

  if (!isMainPage) {
      return <>{children}</>;
  }
  
  if (isMobile === undefined) {
    return null;
  }

  const PageLayout = isMobile ?
    <MobileLayout pathname={pathname} totalUnreadCount={totalUnreadCount}>{children}</MobileLayout> :
    <DesktopLayout pathname={pathname} totalUnreadCount={totalUnreadCount}>{children}</DesktopLayout>;

  return (
    <>
        <div 
          className="fixed inset-0 w-full h-full bg-cover bg-center -z-10"
          style={{ backgroundImage: `url(https://firebasestorage.googleapis.com/v0/b/studio-3296654529-1ca05.firebasestorage.app/o/appData%2Fbackground%2FIMG-20251019-WA0004.jpg?alt=media&token=d02947ef-78e0-4107-aa8b-ab490987c79e)` }}
        />
        <div className="fixed inset-0 w-full h-full bg-black/75 -z-10" />
        {PageLayout}
    </>
  );
}

    