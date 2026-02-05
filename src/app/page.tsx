import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { JodawnLogo } from '@/components/shared/JodawnLogo';

export default function LandingPage() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        muted
        playsInline
        poster="https://picsum.photos/seed/romance/1920/1080"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="https://firebasestorage.googleapis.com/v0/b/studio-3296654529-1ca05.firebasestorage.app/o/appData%2Fmain%2Fgrok_video_2025-12-29-07-23-29.mp4?alt=media&token=521a7a94-c495-4b50-921f-b1dfc9d71322" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute top-0 left-0 w-full h-full bg-black/75 z-10"></div>
      <main className="relative z-20 flex flex-col items-center justify-center min-h-screen text-foreground p-4">
        <div className="text-center">
          <JodawnLogo className="w-24 h-24 mx-auto mb-4" />
          <h1 className="text-5xl font-bold font-headline mb-2 text-white">JODAWN</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Find your soulmate in the Chakma community.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
          <Button asChild className="w-full" size="lg">
            <Link href="/auth?view=signup">Let's Get Started</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
