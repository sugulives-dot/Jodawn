
"use client";

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { JodawnLogo } from '@/components/shared/JodawnLogo';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { ScrollArea } from '@/components/ui/scroll-area';
import { Mail } from 'lucide-react';

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function LandingPage() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        muted
        playsInline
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
          <p className="text-lg text-slate-200 mb-8">
            Find your soulmate in the Chakma community.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/auth?view=signup">Let's Get Started</Link>
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="lg">FAQs</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Frequently Asked Questions</DialogTitle>
              </DialogHeader>
              <ScrollArea className="max-h-[60vh] pr-4">
                <div className="py-4 space-y-4 text-sm">
                  <div className="space-y-2">
                    <h3 className="font-bold text-base">What is Jodawn?</h3>
                    <p className="text-muted-foreground">
                      Jodawn is a dedicated community-driven dating and matrimonial platform created exclusively for the Chakma community. It is a space for meaningful connections and long-term commitments, not casual hook-ups.
                      The name "Jodawn" holds deep cultural significance, symbolizing the beginning of a connection or journey. In Chakma culture, "Jodawn/Jodon" also refers to the marital knot, akin to the sacred bond in many wedding ceremonies, symbolizing the union of marriage.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-base">Why Jodawn?</h3>
                    <p className="text-muted-foreground">
                      Jodawn was necessary for the Chakma community because mainstream matrimonial apps often don't cater to smaller communities. Our platform provides a dedicated space where members can connect with others who share their cultural background, values, and traditions, fostering more meaningful and compatible relationships.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-base">Is my personal information safe on Jodawn?</h3>
                    <p className="text-muted-foreground">
                      Yes, your privacy and security are our top priorities. We employ industry-standard security measures, including data encryption and secure cloud storage, to protect your personal information. Our platform is built with strict privacy controls and content protection features to ensure your data is handled responsibly and used only to help you find meaningful connections within the community. We do not share your personal information with third parties without your consent.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-base">What safety measures are in place?</h3>
                    <p className="text-muted-foreground">
                      We are committed to creating a safe and trustworthy environment. Our platform includes multiple layers of security:
                    </p>
                      <ul className="list-disc list-inside pl-2 mt-2 space-y-1 text-muted-foreground">
                        <li><strong>Content Protection:</strong> We've implemented measures to prevent unauthorized copying and screen-grabbing of profiles and photos.</li>
                        <li><strong>AI Image Moderation:</strong> All uploaded photos are automatically scanned by AI to block inappropriate or AI-generated content.</li>
                        <li><strong>Profile Verification:</strong> Users can verify their identity to get a "Verified" badge, increasing trust within the community.</li>
                        <li><strong>Secure Data:</strong> Your personal information is protected with database security rules and encryption.</li>
                        <li><strong>Report & Block:</strong> You can easily report or block any user who violates our community guidelines.</li>
                      </ul>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-base">Is Jodawn free to use?</h3>
                    <p className="text-muted-foreground">
                      As an experimental project, Jodawn will remain free for the time being. If things look good in the long run, we may introduce membership tiers like Free, Free (Trial Period), Silver, Bronze, and Gold. We might also add other communities depending on demand.
                    </p>
                  </div>
                </div>
              </ScrollArea>
              <DialogFooter className="pt-4 border-t flex-col sm:flex-col sm:justify-center sm:space-x-0 gap-2">
                  <div className="text-center text-sm text-muted-foreground pb-2">Contact Us</div>
                  <div className="flex flex-row justify-center gap-2">
                    <Button asChild variant="outline" className="flex-1">
                        <a href="mailto:contactjodawn@gmail.com" target="_blank">
                            <Mail className="mr-2 h-4 w-4" /> Email
                        </a>
                    </Button>
                    <Button asChild variant="outline" className="flex-1">
                        <a href="https://www.instagram.com/jodawn.app" target="_blank" className="flex items-center">
                            <InstagramIcon className="mr-2 h-4 w-4" /> Instagram
                        </a>
                    </Button>
                  </div>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </main>
    </div>
  );
}
