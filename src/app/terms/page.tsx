
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function TermsOfServicePage() {
  return (
    <div className="relative min-h-screen font-sans">
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url(https://firebasestorage.googleapis.com/v0/b/studio-3296654529-1ca05.firebasestorage.app/o/appData%2Fbackground%2FIMG-20251019-WA0004.jpg?alt=media&token=d02947ef-78e0-4107-aa8b-ab490987c79e)` }}
      />
      <div className="absolute inset-0 w-full h-full bg-black/75" />
      <div className="relative z-10 flex flex-col min-h-screen text-white">
        <header className="flex items-center p-4 bg-transparent sticky top-0 border-b border-white/10">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/auth">
              <ArrowLeft />
            </Link>
          </Button>
          <h1 className="text-xl font-bold text-center flex-1">Terms of Service</h1>
          <div className="w-10" />
        </header>
        <main className="flex-1 p-6">
            <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Terms of Service</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="font-bold text-destructive">
                        [This is placeholder text. Please replace this with your own Terms of Service.]
                    </p>
                    <p>
                        Welcome to Jodawn! These terms and conditions outline the rules and regulations for the use of Jodawn's Website, located at jodawn.app.
                    </p>
                    <p>
                        By accessing this website we assume you accept these terms and conditions. Do not continue to use Jodawn if you do not agree to take all of the terms and conditions stated on this page.
                    </p>
                    <h3 className="font-bold pt-2">Eligibility</h3>
                    <p>
                        You must be at least 18 years of age to use this service. By using our service, you represent and warrant that you have the right, authority, and capacity to enter into this Agreement and to abide by all of the terms and conditions of this Agreement.
                    </p>
                    <h3 className="font-bold pt-2">User Conduct</h3>
                    <p>
                        You are solely responsible for the content and information you post, upload, publish, link to, transmit, record, display or otherwise make available (hereinafter, "post") on the Service or transmit to other members. You agree to not post on the Service, or transmit to other members, any defamatory, inaccurate, abusive, obscene, profane, offensive, sexually oriented, threatening, harassing, racially offensive, or illegal material, or any material that infringes or violates another party's rights.
                    </p>
                    <h3 className="font-bold pt-2">Account Security</h3>
                    <p>
                        You are responsible for maintaining the confidentiality of the username and password you designate during the registration process, and you are solely responsible for all activities that occur under your username and password.
                    </p>
                    <h3 className="font-bold pt-2">Termination of Account</h3>
                     <p>
                        We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                    </p>
                </CardContent>
            </Card>
        </main>
      </div>
    </div>
  );
}
