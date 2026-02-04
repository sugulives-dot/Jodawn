"use client";

import BottomNav from '@/components/shared/BottomNav';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import type { User } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, doc, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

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
        {user.updatedAt ? formatDistanceToNow(new Date(user.updatedAt as string), { addSuffix: true }) : ''}
      </div>
    </div>
  </Link>
);

const MatchGridItem = ({ user }: { user: User }) => {
    const lastActiveDate = user.lastActive ? new Date(user.lastActive as string) : null;
    return (
        <Link href={`/profile/${user.uid}`} className="block">
            <Card className="overflow-hidden h-full shadow-md hover:shadow-lg transition-shadow bg-card">
                <div className="relative aspect-[3/4] w-full">
                    <Image src={user.photos[0]} alt={user.name} fill objectFit="cover" data-ai-hint="person portrait"/>
                </div>
                <CardContent className="p-2 text-center">
                    <p className="font-semibold truncate text-sm">{user.name}</p>
                    {lastActiveDate && (
                      <p className="text-xs text-muted-foreground truncate">
                          Active {formatDistanceToNow(lastActiveDate, { addSuffix: true })}
                      </p>
                    )}
                </CardContent>
            </Card>
        </Link>
    );
}

const ListSkeleton = () => (
    <div className="space-y-2">
        {Array.from({length: 5}).map((_, i) => (
            <div key={i} className="flex items-center gap-4 p-3">
                <Skeleton className="h-14 w-14 rounded-full" />
                <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                </div>
            </div>
        ))}
    </div>
)

const GridSkeleton = () => (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {Array.from({length: 6}).map((_, i) => (
            <div key={i} className="space-y-2">
                <Skeleton className="aspect-[3/4] w-full" />
                <Skeleton className="h-4 w-3/4 mx-auto" />
                <Skeleton className="h-3 w-1/2 mx-auto" />
            </div>
        ))}
    </div>
)


export default function MatchesPage() {
  const { user: authUser } = useUser();
  const firestore = useFirestore();
  const [visibleMatchesCount, setVisibleMatchesCount] = useState(10);
  
  const currentUserDocRef = useMemoFirebase(
    () => (authUser ? doc(firestore, 'users', authUser.uid) : null),
    [firestore, authUser]
  );
  const { data: currentUser, loading: currentUserLoading } = useDoc<User>(currentUserDocRef);
  
  const matchesQuery = useMemoFirebase(
    () => (firestore && currentUser && currentUser.matches?.length > 0 ? 
        query(collection(firestore, 'users'), where('uid', 'in', currentUser.matches)) 
        : null),
    [firestore, currentUser]
  );
  
  const { data: matchedUsers, loading: matchesLoading } = useCollection<User>(matchesQuery);

  const isLoading = currentUserLoading || matchesLoading;
  
  const sortedMatches = useMemo(() => 
    matchedUsers?.sort((a, b) => {
        const aDate = a.updatedAt ? new Date(a.updatedAt as string).getTime() : 0;
        const bDate = b.updatedAt ? new Date(b.updatedAt as string).getTime() : 0;
        return bDate - aDate;
    }) || [], 
  [matchedUsers]);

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
                    {isLoading ? <ListSkeleton /> : sortedMatches.length > 0 ? (
                      sortedMatches.map(user => <MatchListItem key={user.uid} user={user} />)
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
                {isLoading ? <GridSkeleton /> : sortedMatches.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {sortedMatches.slice(0, visibleMatchesCount).map(user => <MatchGridItem key={user.uid} user={user} />)}
                  </div>
                  {visibleMatchesCount < sortedMatches.length && (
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
