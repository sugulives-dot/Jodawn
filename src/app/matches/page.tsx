"use client";

import BottomNav from '@/components/shared/BottomNav';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { profiles, currentUser } from '@/lib/data';
import type { User } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';

const MatchListItem = ({ user }: { user: User }) => (
  <Link href={`/chat/${user.uid}`} className="block hover:bg-accent rounded-lg">
    <div className="flex items-center gap-4 p-3">
      <Avatar className="h-14 w-14 border-2 border-primary/20">
        <AvatarImage src={user.photos[0]} alt={user.name} data-ai-hint="person photo" />
        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold truncate text-base">{user.name}</h3>
        <p className="text-sm text-muted-foreground truncate">You matched! Start a conversation.</p>
      </div>
      <div className="text-xs text-muted-foreground">
        {formatDistanceToNow(new Date(), { addSuffix: true })}
      </div>
    </div>
  </Link>
);


const MatchGridItem = ({ user }: { user: User }) => (
    <Link href={`/profile/${user.uid}`} className="block">
        <Card className="overflow-hidden h-full shadow-md hover:shadow-lg transition-shadow bg-card">
            <div className="relative aspect-[3/4] w-full">
                <Image src={user.photos[0]} alt={user.name} fill objectFit="cover" data-ai-hint="person portrait"/>
            </div>
            <CardContent className="p-2 text-center">
                <p className="font-semibold truncate text-sm">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">Active {formatDistanceToNow(user.lastActive, { addSuffix: true })}</p>
            </CardContent>
        </Card>
    </Link>
);


export default function MatchesPage() {
  const matchedUsers = useMemo(() => currentUser.matches
    .slice()
    .reverse()
    .map(uid => profiles.find(p => p.uid === uid))
    .filter((p): p is User => Boolean(p)), []);
    
  const [visibleMatchesCount, setVisibleMatchesCount] = useState(10);

  return (
    <div className="min-h-screen bg-transparent">
        <header className="flex justify-between items-center p-4 bg-[#EF4444] text-white sticky top-0 z-10">
            <div className="w-10"></div>
            <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">Matches</h1>
            <div className="w-10"></div>
        </header>
        <main className="pb-16 pt-4">
          <div className="px-4">
            <Tabs defaultValue="matches" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-muted">
                <TabsTrigger value="matches">Matches</TabsTrigger>
                <TabsTrigger value="messages">Messages</TabsTrigger>
              </TabsList>
              <TabsContent value="messages" className="mt-4">
                  <div className="relative mb-4">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input placeholder="Search Messages..." className="pl-10 bg-card border-border" />
                  </div>
                  <div className="flex flex-col divide-y divide-border">
                    {matchedUsers.length > 0 ? (
                      matchedUsers.map(user => <MatchListItem key={user.uid} user={user} />)
                    ) : (
                      <p className="p-8 text-center text-muted-foreground">No messages yet.</p>
                    )}
                  </div>
              </TabsContent>
              <TabsContent value="matches" className="mt-4">
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search Matches..." className="pl-10 bg-card border-border" />
                </div>
                {matchedUsers.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {matchedUsers.slice(0, visibleMatchesCount).map(user => <MatchGridItem key={user.uid} user={user} />)}
                  </div>
                  {visibleMatchesCount < matchedUsers.length && (
                    <div className="text-center mt-6">
                        <Button onClick={() => setVisibleMatchesCount(prev => prev + 10)}>See More</Button>
                    </div>
                  )}
                </>
                ) : (
                <div className="text-center py-16">
                    <p className="text-muted-foreground">No new matches yet. Keep swiping!</p>
                </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </main>
        <BottomNav />
    </div>
  );
}
