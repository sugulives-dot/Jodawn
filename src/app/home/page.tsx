"use client";

import { useState, useMemo, useEffect } from 'react';
import { X, Heart, BadgeCheck, MapPin, Clock, MessageSquare, RefreshCw, Users, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import * as React from 'react';
import BottomNav from '@/components/shared/BottomNav';
import { getAgeColor } from '@/lib/utils';
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, doc, query, where, getDocs, writeBatch } from 'firebase/firestore';
import type { User } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { sendInterestAndCheckForMatch } from '@/firebase/firestore/user';
import { useToast } from '@/hooks/use-toast';

const ActionCard = ({ icon, title, description, onClick }: { icon: React.ElementType, title: string, description: string, onClick?: () => void }) => (
    <div onClick={onClick} className="cursor-pointer">
      <Card className="bg-card/50 hover:bg-card/80 transition-colors group">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="bg-primary/10 text-white p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
            {React.createElement(icon, { className: "w-6 h-6"})}
          </div>
          <div>
            <h3 className="font-semibold text-base">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

const ProfileCardSkeleton = () => (
    <Skeleton className="relative w-full max-w-sm h-[70vh] max-h-[600px] rounded-2xl" />
);

export default function HomePage() {
  const { user: authUser } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [discoverableProfiles, setDiscoverableProfiles] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);

  const currentUserDocRef = useMemoFirebase(
      () => (authUser ? doc(firestore, 'users', authUser.uid) : null),
      [firestore, authUser]
  );
  const { data: currentUser, loading: currentUserLoading } = useDoc<User>(currentUserDocRef);

  const usersCollectionRef = useMemoFirebase(() => (firestore ? collection(firestore, 'users') : null), [firestore]);
  const { data: allUsers, loading: allUsersLoading } = useCollection<User>(usersCollectionRef);

  useEffect(() => {
      if (currentUserLoading || allUsersLoading || !currentUser || !allUsers) {
          setLoading(true);
          return;
      };

      const unseenProfiles = allUsers.filter(profile => {
          if (profile.uid === currentUser.uid) return false;
          if (!profile.gender || !profile.interestedIn) return false; // Skip profiles with missing data
          
          const alreadyInteracted = currentUser.interestsSent?.includes(profile.uid) || currentUser.matches?.includes(profile.uid);
          if (alreadyInteracted) return false;

          const currentUserSeesProfile = currentUser.interestedIn === profile.gender;
          const profileSeesCurrentUser = profile.interestedIn === currentUser.gender;
          return currentUserSeesProfile && profileSeesCurrentUser;
      });
      
      setDiscoverableProfiles(unseenProfiles);
      setLoading(false);
      setCurrentIndex(0);

  }, [currentUser, allUsers, currentUserLoading, allUsersLoading]);
  
  const handleInteraction = async (liked: boolean) => {
    if (!currentProfile || !authUser || !firestore || !currentUser || isInteracting) return;
    
    setIsInteracting(true);
    
    if(liked) {
       try {
            const { match } = await sendInterestAndCheckForMatch(firestore, currentUser, currentProfile);
            if (match) {
                toast({
                    title: "It's a Match! 🎉",
                    description: `You and ${currentProfile.name} have matched. You can now message each other.`,
                });
            } else {
                 toast({
                    title: 'Interest Sent!',
                    description: `You've shown interest in ${currentProfile.name}.`,
                });
            }
        } catch (error) {
            console.error("Error sending interest:", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not send interest.' });
            setIsInteracting(false);
            return;
        }
    }

    setCurrentIndex(prevIndex => prevIndex + 1);
    setIsInteracting(false);
  };

  const resetProfiles = () => {
    // Re-trigger the useEffect to refilter profiles. For now, just reset index.
    setCurrentIndex(0);
  }
  
  const currentProfile = discoverableProfiles[currentIndex];
  const lastActiveDate = currentProfile?.lastActive ? new Date(currentProfile.lastActive as string) : null;

  return (
    <div className="min-h-screen bg-transparent">
      <header className="flex justify-between items-center p-4 bg-[#EF4444] text-white sticky top-0 z-10">
          <div className="w-10"></div>
          <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">Home</h1>
          <div className="w-10"></div>
      </header>
      <main className="pb-16 pt-4">
        <div className="flex flex-col min-h-[calc(100vh-8rem)] justify-center items-center px-4">
          {loading || currentUserLoading ? (
            <>
                <ProfileCardSkeleton />
                <div className="flex justify-center gap-6 mt-6">
                    <Skeleton className="w-20 h-20 rounded-full" />
                    <Skeleton className="w-20 h-20 rounded-full" />
                </div>
            </>
          ) : currentProfile ? (
            <>
              <Card className="relative w-full max-w-sm h-[70vh] max-h-[600px] overflow-hidden rounded-2xl shadow-lg group">
                {isInteracting && (
                    <div className="absolute inset-0 bg-black/50 z-10 flex items-center justify-center">
                        <Loader2 className="w-12 h-12 text-white animate-spin" />
                    </div>
                )}
                <Image
                  src={currentProfile.photos[0]}
                  alt={currentProfile.name}
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  data-ai-hint="person photo"
                  sizes="(max-width: 640px) 100vw, 384px"
                />
                {currentProfile.isPhotoVerified && 
                  <div className="absolute top-4 right-4 bg-blue-500 rounded-full p-1.5">
                      <BadgeCheck className="w-6 h-6 text-white" />
                  </div>
                }
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <CardContent className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <Link href={`/profile/${currentProfile.uid}`} className="block">
                    <h2 className="text-2xl font-bold truncate">{currentProfile.name}</h2>
                  </Link>
                  <div className="mt-2 space-y-1 text-slate-200">
                    <div className="flex items-baseline gap-2 truncate text-sm">
                        <span style={{ color: getAgeColor(currentProfile.age) }} className="font-bold text-lg">{currentProfile.age}</span>
                        <span className="flex items-center gap-1.5">
                            <Users className="w-4 h-4 shrink-0" /> {currentProfile.clanGoza}
                        </span>
                    </div>
                    <p className="flex items-center gap-1.5 truncate text-sm">
                      <MapPin className="w-4 h-4 shrink-0" /> {currentProfile.locationState}, {currentProfile.locationCountry}
                    </p>
                    {lastActiveDate && (
                    <p className="text-xs flex items-center gap-1.5 truncate">
                      <Clock className="w-4 h-4 shrink-0" /> 
                      Active {formatDistanceToNow(lastActiveDate, { addSuffix: true })}
                    </p>
                    )}
                  </div>
                </CardContent>
              </Card>
              <div className="flex justify-center gap-6 mt-6">
                <Button
                  variant="outline"
                  size="icon"
                  className="w-20 h-20 rounded-full border-2 bg-card hover:bg-secondary text-secondary-foreground"
                  onClick={() => handleInteraction(false)}
                  disabled={isInteracting}
                >
                  <X className="w-10 h-10" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="w-20 h-20 rounded-full border-2 border-primary text-primary bg-card hover:bg-primary/10"
                  onClick={() => handleInteraction(true)}
                  disabled={isInteracting}
                >
                  <Heart className="w-10 h-10" />
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center w-full max-w-md mx-auto">
              <h2 className="text-2xl font-bold font-headline mb-4">No More Profiles</h2>
              <p className="text-muted-foreground mb-8 text-base">
                You've seen all available profiles that match your preference. Don't worry, new members are joining every day.
              </p>
              <div className="space-y-4 w-full text-left">
                <Link href="/matches">
                    <ActionCard 
                      icon={MessageSquare}
                      title="Chat with Matches"
                      description="Connect with people who showed interest"
                    />
                </Link>
                 <ActionCard 
                  icon={RefreshCw}
                  title="Revisit Profiles"
                  description="This feature is coming soon"
                />
                <ActionCard 
                  icon={Users}
                  title="Wait for New Registrations"
                  description="Keep checking back - we're growing our community"
                />
              </div>
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
