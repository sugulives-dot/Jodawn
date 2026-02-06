"use client";

import * as React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, BadgeCheck, MessageCircle, Heart, MoreVertical, Flag, ShieldX, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { format } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { cn, toProperCase, safeNewDate, calculateProfileCompletion } from '@/lib/utils';
import { useUser, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import type { User } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { sendInterestAndCheckForMatch, blockUser } from '@/firebase/firestore/user';
import { CircularProgress } from '@/components/ui/circular-progress';
import { DetailItem } from '@/components/shared/DetailItem';
import { MembershipBadge } from '@/components/shared/MembershipBadge';

const ProfilePageSkeleton = () => (
    <div className="px-4 space-y-6">
        <div className="flex flex-col items-center space-y-4">
            <Skeleton className="h-28 w-28 rounded-full" />
            <div className="text-center space-y-2">
                <Skeleton className="h-7 w-40" />
                <Skeleton className="h-5 w-32" />
            </div>
        </div>
        <Card><CardHeader><Skeleton className="h-6 w-24" /></CardHeader><CardContent><Skeleton className="h-12 w-full" /></CardContent></Card>
        <Card><CardHeader><Skeleton className="h-6 w-32" /></CardHeader><CardContent className="flex flex-wrap gap-2"><Skeleton className="h-6 w-16" /><Skeleton className="h-6 w-20" /><Skeleton className="h-6 w-14" /></CardContent></Card>
        <Card><CardHeader><Skeleton className="h-6 w-28" /></CardHeader><CardContent className="p-0 px-6 pb-4 space-y-4"><Skeleton className="h-5" /><Skeleton className="h-5" /><Skeleton className="h-5" /></CardContent></Card>
    </div>
);

export default function UserProfilePage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const { user: authUser } = useUser();
  const firestore = useFirestore();

  const userId = params.id as string;
  const [isLiking, setIsLiking] = React.useState(false);
  const [isBlocking, setIsBlocking] = React.useState(false);


  const userDocRef = useMemoFirebase(() => (firestore && userId ? doc(firestore, 'users', userId) : null), [firestore, userId]);
  const { data: user, loading: userLoading } = useDoc<User>(userDocRef);

  const currentUserDocRef = useMemoFirebase(() => (firestore && authUser ? doc(firestore, 'users', authUser.uid) : null), [firestore, authUser]);
  const { data: currentUser, loading: currentUserLoading } = useDoc<User>(currentUserDocRef);
  
  const profileCompletion = calculateProfileCompletion(user);

  const canViewProfile = React.useMemo(() => {
    if (!user || !currentUser) return false;
    if (user.uid === currentUser.uid) return false;
    
    const currentUserSeesProfile = currentUser.interestedIn === user.gender;
    const profileSeesCurrentUser = user.interestedIn === currentUser.gender;
    return currentUserSeesProfile && profileSeesCurrentUser;
  }, [user, currentUser]);

  const handleReport = () => {
    toast({
      title: 'User Reported',
      description: `${user?.name} has been reported. Our team will review this.`,
      variant: 'destructive',
    });
  };

  const handleBlock = async () => {
    if (!user || !authUser || isBlocking) return;
    setIsBlocking(true);
    try {
        await blockUser(firestore, authUser.uid, user.uid);
        toast({
            title: 'User Blocked',
            description: `You will no longer see ${user?.name}'s profile or messages.`,
            variant: 'destructive',
        });
        router.back();
    } catch (error) {
        console.error("Error blocking user:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not block user.' });
        setIsBlocking(false);
    }
  };
  
  const handleLike = async () => {
    if (!user || !currentUser || isLiking) return;
    setIsLiking(true);
    try {
      const { match } = await sendInterestAndCheckForMatch(firestore, currentUser, user);
      if (match) {
        toast({
          title: "It's a Match! 🎉",
          description: `You and ${user.name} have matched. You can now message each other.`,
        });
      } else {
        toast({
          title: 'Interest Sent!',
          description: `You've shown interest in ${user.name}.`,
        });
      }
    } catch (error) {
      console.error("Error sending interest:", error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not send interest.' });
    } finally {
        setIsLiking(false);
    }
  };

  const isLoading = userLoading || currentUserLoading;
  
  if (isLoading) {
    return (
      <div className="bg-transparent">
        <header className="flex justify-between items-center p-4 bg-transparent border-b border-white/10 text-white sticky top-0 z-10">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="hover:bg-white/10"><ArrowLeft /></Button>
            <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">Profile</h1>
            <div className="w-10"></div>
        </header>
        <div className="pb-16 pt-4"><ProfilePageSkeleton /></div>
      </div>
    );
  }

  if (!user || !canViewProfile) {
    return (
      <div className="bg-transparent">
         <header className="flex justify-between items-center p-4 bg-transparent border-b border-white/10 text-white sticky top-0 z-10">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="hover:bg-white/10"><ArrowLeft /></Button>
            <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">Profile</h1>
            <div className="w-10"></div>
        </header>
        <div className="pb-16 pt-4">
          <div className="flex flex-col h-full items-center justify-center p-8 text-center">
            <p className="text-lg font-semibold">Profile Not Found</p>
            <p className="text-muted-foreground">This user may not exist, or you may not have permission to view their profile.</p>
          </div>
        </div>
      </div>
    );
  }

  const isMatch = currentUser?.matches.includes(user.uid) || false;
  const interestSent = currentUser?.interestsSent.includes(user.uid) || false;
  const dob = safeNewDate(user?.dob);


  return (
    <div className="bg-transparent">
        <header className="flex justify-between items-center p-4 bg-transparent border-b border-white/10 text-white sticky top-0 z-10">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="hover:bg-white/10">
              <ArrowLeft />
          </Button>
          <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">Profile</h1>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-white/10" disabled={isBlocking}>
                <MoreVertical />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleReport} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                <Flag className="mr-2 h-4 w-4" />
                <span>Report User</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleBlock} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                {isBlocking ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <ShieldX className="mr-2 h-4 w-4" />}
                <span>{isBlocking ? "Blocking...":"Block User"}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
      <div className="pb-16 pt-4">
        <div className="px-4 space-y-6">
           <div className="flex flex-col items-center space-y-4">
              <CircularProgress
                  progress={profileCompletion}
                  size={128}
                  strokeWidth={6}
                  trackClassName="text-red-400/30"
                  progressClassName={cn(profileCompletion === 100 ? "text-green-500" : "text-red-800")}
              >
                  <Avatar className="h-28 w-28">
                      <AvatarImage src={user.photos[0]} alt={user.name} data-ai-hint="person photo" />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
              </CircularProgress>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <h1 className="text-2xl font-bold">{user.name}</h1>
                  <MembershipBadge membershipStatus={user.membershipStatus} />
                </div>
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
              {dob && <DetailItem label="Date of Birth" value={format(dob, 'MMM dd, yyyy')} />}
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
            ) : interestSent ? (
                <Button size="lg" disabled variant="outline" className="w-full text-base">
                    <Heart className="mr-2 h-5 w-5"/> Interest Sent
                </Button>
            ) : (
                <Button size="lg" variant="outline" className="w-full text-primary border-primary text-base" onClick={handleLike} disabled={isLiking}>
                    {isLiking ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Heart className="mr-2 h-5 w-5"/>}
                    {isLiking ? 'Sending...' : 'Like'}
                </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
