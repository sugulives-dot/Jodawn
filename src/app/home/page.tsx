"use client";

import { useState, useMemo } from 'react';
import { X, Heart, BadgeCheck, MapPin, Clock, MessageSquare, RefreshCw, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { profiles, currentUser } from '@/lib/data';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import * as React from 'react';
import BottomNav from '@/components/shared/BottomNav';
import { getAgeColor } from '@/lib/utils';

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

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const discoverableProfiles = useMemo(() => {
    return profiles.filter(profile => {
      if (profile.uid === currentUser.uid) return false;
      const currentUserSeesProfile = currentUser.interestedIn === profile.gender;
      const profileSeesCurrentUser = profile.interestedIn === currentUser.gender;
      return currentUserSeesProfile && profileSeesCurrentUser;
    });
  }, []);

  const handleInteraction = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1));
  };

  const resetProfiles = () => {
    setCurrentIndex(0);
  }
  
  const currentProfile = discoverableProfiles[currentIndex];

  return (
    <div className="min-h-screen bg-transparent">
      <header className="flex justify-between items-center p-4 bg-[#EF4444] text-white sticky top-0 z-10">
          <div className="w-10"></div>
          <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">Home</h1>
          <div className="w-10"></div>
      </header>
      <main className="pb-16 pt-4">
        <div className="flex flex-col min-h-[calc(100vh-8rem)] justify-center items-center px-4">
          {currentProfile ? (
            <>
              <Card className="relative w-full max-w-sm h-[70vh] max-h-[600px] overflow-hidden rounded-2xl shadow-lg group">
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
                    <p className="text-xs flex items-center gap-1.5 truncate">
                      <Clock className="w-4 h-4 shrink-0" /> 
                      Active {formatDistanceToNow(currentProfile.lastActive, { addSuffix: true })}
                    </p>
                  </div>
                </CardContent>
              </Card>
              <div className="flex justify-center gap-6 mt-6">
                <Button
                  variant="outline"
                  size="icon"
                  className="w-20 h-20 rounded-full border-2 bg-card hover:bg-secondary text-secondary-foreground"
                  onClick={handleInteraction}
                >
                  <X className="w-10 h-10" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="w-20 h-20 rounded-full border-2 border-primary text-primary bg-card hover:bg-primary/10"
                  onClick={handleInteraction}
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
                  description="Give profiles another chance"
                  onClick={resetProfiles}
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
