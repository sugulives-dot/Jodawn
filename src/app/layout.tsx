import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from '@/firebase';
import AppLayout from '@/components/shared/AppLayout';
import { ContentProtection } from '@/components/shared/ContentProtection';

export const metadata: Metadata = {
  title: 'Jodawn',
  description: 'Chakma Community Matching Web App',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="preload" as="video" href="https://firebasestorage.googleapis.com/v0/b/studio-3296654529-1ca05.firebasestorage.app/o/appData%2Fmain%2Fgrok_video_2025-12-29-07-23-29.mp4?alt=media&token=521a7a94-c495-4b50-921f-b1dfc9d71322" type="video/mp4" />
      </head>
      <body className="font-sans antialiased">
        <FirebaseClientProvider>
          <AppLayout>{children}</AppLayout>
        </FirebaseClientProvider>
        <Toaster />
        <ContentProtection />
      </body>
    </html>
  );
}
