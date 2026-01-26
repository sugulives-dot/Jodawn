"use client";

import AppShell from '@/components/shared/AppShell';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, BadgeCheck, MessageCircle, Heart } from 'lucide-react';
import { profiles } from '@/lib/data';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';

const DetailItem = ({ label, value }: { label: string, value: string | number }) => (
  <div className="flex justify-between py-3 text-sm">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium text-right">{value}</span>
  </div>
);

export default function UserProfilePage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id as string;
  const user = profiles.find(p => p.uid === userId);

  if (!user) {
    return (
      <AppShell>
        <div className="flex flex-col h-full items-center justify-center">
          <p>User not found.</p>
          <Button onClick={() => router.back()} variant="ghost" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <div className="pb-24">
      <div className="relative h-96">
        <Image
          src={user.photos[0]}
          alt={user.name}
          fill
          priority
          className="object-cover"
          data-ai-hint="person photo"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <Button variant="ghost" size="icon" className="absolute top-4 left-4 text-white bg-black/20 hover:bg-black/40" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-center">
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-3xl font-bold">{user.name}, {user.age}</h1>
            {user.isPhotoVerified && <BadgeCheck className="w-6 h-6 text-blue-500 shrink-0" />}
          </div>
          <p className="text-slate-200">{user.locationState}, {user.locationCountry}</p>
        </div>
      </div>
      
      <div className="px-4 space-y-6 mt-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>About Me</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{user.bio}</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Interests</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {user.interests.map(interest => (
              <Badge key={interest} variant="secondary">{interest}</Badge>
            ))}
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="divide-y p-0 px-6 pb-4">
            <DetailItem label="Height" value={`${user.heightCm} cm`} />
            <DetailItem label="Marital Status" value={user.maritalStatus} />
            <DetailItem label="Clan (Goza)" value={user.clanGoza} />
            <DetailItem label="Qualification" value={user.highestQualification} />
            <DetailItem label="Employment" value={user.employmentStatus} />
            <DetailItem label="Annual Income" value={user.annualIncome} />
          </CardContent>
        </Card>

        {user.photos.length > 1 && (
           <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Photos</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
                {user.photos.map((photo, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden">
                        <Image src={photo} alt={`${user.name} photo ${index + 1}`} fill className="object-cover" data-ai-hint="person photo"/>
                    </div>
                ))}
            </CardContent>
           </Card>
        )}
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm p-4 border-t z-50">
        <div className="max-w-lg mx-auto grid grid-cols-2 gap-4">
            <Button size="lg" variant="outline" className="w-full text-primary border-primary">
                <Heart className="mr-2 h-5 w-5"/> Like
            </Button>
            <Button size="lg" asChild className="w-full">
                <Link href={`/chat/${user.uid}`}>
                    <MessageCircle className="mr-2 h-5 w-5" /> Message
                </Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
