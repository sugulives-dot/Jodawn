
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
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
          <h1 className="text-xl font-bold text-center flex-1">Privacy Policy</h1>
          <div className="w-10" />
        </header>
        <main className="flex-1 p-6">
            <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Privacy Policy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="font-bold text-destructive">
                        [This is placeholder text. Please replace this with your own Privacy Policy.]
                    </p>
                    <p>
                        Your privacy is important to us. It is Jodawn's policy to respect your privacy regarding any information we may collect from you across our website, jodawn.app, and other sites we own and operate.
                    </p>
                    <h3 className="font-bold pt-2">Information We Collect</h3>
                    <p>
                        We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used.
                    </p>
                    <p>
                        The personal information we collect includes, but is not limited to, your name, email address, date of birth, photos, and other profile details you provide during onboarding.
                    </p>
                    <h3 className="font-bold pt-2">How We Use Your Information</h3>
                    <p>
                        We use the information we collect to operate and maintain our service, to match you with other users, to communicate with you, and to improve our platform. We will not share your personal information with any third-party, except as needed to provide our services (like storing photos) or if required by law.
                    </p>
                     <h3 className="font-bold pt-2">Data Security</h3>
                    <p>
                        We take security seriously and take reasonable precautions to protect your information. We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure.
                    </p>
                    <h3 className="font-bold pt-2">Your Rights</h3>
                     <p>
                        You are free to refuse our request for your personal information, with the understanding that we may be unable to provide you with some of your desired services. You have the right to access, update, or delete your personal information by visiting your profile page.
                    </p>
                </CardContent>
            </Card>
        </main>
      </div>
    </div>
  );
}
