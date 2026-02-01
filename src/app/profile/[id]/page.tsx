"use client";

import * as React from 'react';
import BottomNav from '@/components/shared/BottomNav';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, BadgeCheck, MessageCircle, Heart, MoreVertical, Flag, ShieldX } from 'lucide-react';
import { profiles, currentUser } from '@/lib/data';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { format } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { cn, toProperCase } from '@/lib/utils';

const DetailItem = ({ label, value }: { label: string, value: string | number | undefined }) => (
  <div className="flex justify-between py-2 text-sm border-b border-border/20 last:border-b-0">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium text-right truncate">{value}</span>
  </div>
);

export default function UserProfilePage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id as string;
  const user = profiles.find(p => p.uid === userId);
  const { toast } = useToast();

  const canViewProfile = React.useMemo(() => {
    if (!user) return false;
    // A user can't see their own public profile page via this route. They have /profile
    if (user.uid === currentUser.uid) return false;
    
    const currentUserSeesProfile = currentUser.interestedIn === user.gender;
    const profileSeesCurrentUser = user.interestedIn === currentUser.gender;
    return currentUserSeesProfile && profileSeesCurrentUser;
  }, [user]);

  const handleReport = () => {
    toast({
      title: 'User Reported',
      description: `${user?.name} has been reported. Our team will review this.`,
      variant: 'destructive',
    });
  };

  const handleBlock = () => {
    toast({
      title: 'User Blocked',
      description: `You will no longer see ${user?.name}'s profile.`,
      variant: 'destructive',
    });
    router.back();
  };
  
  const handleLike = () => {
    toast({
        title: 'Interest Sent!',
        description: `You've shown interest in ${user?.name}.`,
    });
  };

  if (!user || !canViewProfile) {
    return (
      <div className="min-h-screen bg-transparent">
         <header className="flex justify-between items-center p-4 bg-[#EF4444] text-white sticky top-0 z-10">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="hover:bg-white/10">
                <ArrowLeft />
            </Button>
            <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">Profile</h1>
            <div className="w-10"></div>
        </header>
        <main className="pb-16 pt-4">
          <div className="flex flex-col h-full items-center justify-center">
            <p>User not found or you do not have permission to view this profile.</p>
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  const isMatch = currentUser.matches.includes(user.uid);

  return (
    <div className="min-h-screen bg-transparent">
        <header className="flex justify-between items-center p-4 bg-[#EF4444] text-white sticky top-0 z-10">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="hover:bg-white/10">
              <ArrowLeft />
          </Button>
          <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">Profile</h1>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-white/10">
                <MoreVertical />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleReport} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                <Flag className="mr-2 h-4 w-4" />
                <span>Report User</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleBlock} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                <ShieldX className="mr-2 h-4 w-4" />
                <span>Block User</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
      <main className="pb-16 pt-4">
        <div className="px-4 space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <Avatar className="h-28 w-28">
              <AvatarImage src={user.photos[0]} alt={user.name} data-ai-hint="person photo" />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="text-center">
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <div className="flex items-center justify-center gap-1.5 mt-2">
                  <BadgeCheck className={cn("w-5 h-5", user.isPhotoVerified ? "text-green-500" : "text-gray-500")} />
                  <p className={cn("text-sm font-medium", user.isPhotoVerified ? "text-green-500" : "text-muted-foreground")}>
                    {user.isPhotoVerified ? "Profile Verified" : "Profile Not Verified"}
                  </p>
              </div>
            </div>
          </div>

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
            <CardHeader><CardTitle>Personal Details</CardTitle></CardHeader>
            <CardContent className="p-0 px-6 pb-4">
              <DetailItem label="Date of Birth" value={format(user.dob, 'MMM dd, yyyy')} />
              <DetailItem label="Gender" value={toProperCase(user.gender)} />
              <DetailItem label="Interested In" value={toProperCase(user.interestedIn)} />
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader><CardTitle>Basic Info</CardTitle></CardHeader>
            <CardContent className="p-0 px-6 pb-4">
              <DetailItem label="Marital Status" value={toProperCase(user.maritalStatus)} />
              <DetailItem label="Community" value={toProperCase(user.community)} />
              <DetailItem label="Clan (Goza)" value={toProperCase(user.clanGoza)} />
              <DetailItem label="Religion" value={toProperCase(user.religion)} />
              <DetailItem label="Height" value={`${user.heightCm} cm`} />
              <DetailItem label="Location" value={`${toProperCase(user.locationState)}, ${toProperCase(user.locationCountry)}`} />
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader><CardTitle>Professional Info</CardTitle></CardHeader>
            <CardContent className="p-0 px-6 pb-4">
              <DetailItem label="Highest Qualification" value={toProperCase(user.highestQualification)} />
              <DetailItem label="Employment Status" value={toProperCase(user.employmentStatus)} />
              <DetailItem label="Industry" value={toProperCase(user.industry)} />
              <DetailItem label="Annual Income" value={user.annualIncome} />
            </CardContent>
          </Card>
          
          <Card className="shadow-sm">
            <CardHeader><CardTitle>Family Info</CardTitle></CardHeader>
            <CardContent className="p-0 px-6 pb-4">
              <DetailItem label="Family Type" value={toProperCase(user.familyType)} />
              <DetailItem label="Family Values" value={toProperCase(user.familyValues)} />
              <DetailItem label="Father's Occupation" value={toProperCase(user.fatherOccupation)} />
              <DetailItem label="Mother's Occupation" value={toProperCase(user.motherOccupation)} />
              <DetailItem label="Siblings" value={user.siblingsCount} />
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

          <div className="grid grid-cols-1 gap-4">
            {isMatch ? (
                <Button size="lg" asChild className="w-full text-base">
                    <Link href={`/chat/${user.uid}`}>
                        <MessageCircle className="mr-2 h-5 w-5" /> Message
                    </Link>
                </Button>
            ) : (
                <Button size="lg" variant="outline" className="w-full text-primary border-primary text-base" onClick={handleLike}>
                    <Heart className="mr-2 h-5 w-5"/> Like
                </Button>
            )}
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
