'use client';

import { usePathname } from 'next/navigation';
import { useIsMobile } from '@/hooks/use-mobile';
import BottomNav from '@/components/shared/BottomNav';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from '@/components/ui/sidebar';
import Link from 'next/link';
import { Heart, MessageSquare, Search, User } from 'lucide-react';
import { JodawnLogo } from './JodawnLogo';

const navItems = [
  { href: '/home', icon: Heart, label: 'Home' },
  { href: '/find-match', icon: Search, label: 'Search' },
  { href: '/matches', icon: MessageSquare, label: 'Matches' },
  { href: '/profile', icon: User, label: 'Profile' },
];

const getPageTitle = (pathname: string) => {
    if (pathname.startsWith('/home')) return 'Home';
    if (pathname.startsWith('/find-match')) return 'Find a Match';
    if (pathname.startsWith('/matches')) return 'Matches';
    if (pathname.startsWith('/profile')) return 'Profile';
    return 'Jodawn';
}

const isNavItemActive = (pathname: string, href: string) => {
    if (href === '/home') return pathname === href;
    if (href === '/matches' && pathname.startsWith('/chat')) return true;
    return pathname.startsWith(href);
};

const DesktopLayout = ({ children, pathname }: { children: React.ReactNode, pathname: string }) => {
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
                                    <Link href={item.href}>
                                        <item.icon />
                                        <span>{item.label}</span>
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

const MobileLayout = ({ children, pathname }: { children: React.ReactNode, pathname: string }) => {
  return (
    <div className="min-h-screen bg-transparent">
       <header className="flex justify-between items-center p-4 bg-[#EF4444] text-white sticky top-0 z-10">
            <div className="w-10"></div>
            <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">{getPageTitle(pathname)}</h1>
            <div className="w-10"></div>
        </header>
      <main className="pb-16 pt-4">{children}</main>
      <BottomNav />
    </div>
  );
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const pathname = usePathname();

  const mainPages = ['/home', '/matches', '/find-match', '/profile'];
  const isMainPage = mainPages.includes(pathname);

  if (!isMainPage) {
      return <>{children}</>;
  }
  
  if (isMobile === undefined) {
    return null;
  }

  if (isMobile) {
    return <MobileLayout pathname={pathname}>{children}</MobileLayout>;
  }

  return <DesktopLayout pathname={pathname}>{children}</DesktopLayout>;
}
