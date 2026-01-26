import type { ReactNode } from 'react';
import BottomNav from '@/components/shared/BottomNav';

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-transparent">
      <main className="pb-24 pt-4">{children}</main>
      <BottomNav />
    </div>
  );
}
