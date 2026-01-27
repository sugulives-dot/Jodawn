import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { JodawnLogo } from '@/components/shared/JodawnLogo';

export default function LandingPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-transparent text-foreground p-4">
      <div className="text-center">
        <JodawnLogo className="w-24 h-24 mx-auto mb-4" />
        <h1 className="text-5xl font-bold font-headline mb-2 text-primary">Jodawn</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Find your soulmate in the Chakma community.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
        <Button asChild className="w-full" size="lg">
          <Link href="/auth?view=login">Log In</Link>
        </Button>
        <Button asChild variant="outline" className="w-full" size="lg">
          <Link href="/auth?view=signup">Sign Up</Link>
        </Button>
      </div>
    </main>
  );
}
