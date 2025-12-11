import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4">
      <div className="text-center">
        <Heart className="w-24 h-24 text-primary mx-auto mb-4" />
        <h1 className="text-5xl font-bold font-headline mb-2 text-primary">Jodawn</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Find your soulmate in the Chakma community.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
        <Button asChild className="w-full" size="lg">
          <Link href="/login">Log In</Link>
        </Button>
        <Button asChild variant="outline" className="w-full border-primary hover:bg-primary/10" size="lg">
          <Link href="/register">Sign Up</Link>
        </Button>
      </div>
    </main>
  );
}
