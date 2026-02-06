
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import type { User, ChatMessage, Chat } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, doc, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { toProperCase, safeNewDate, cn, createChatId } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { MembershipBadge } from '@/components/shared/MembershipBadge';

const MatchListItem = ({ user, lastMessage, unreadCount, currentUserId }: { user: User, lastMessage?: ChatMessage, unreadCount?: number, currentUserId?: string }) => {
  const lastMessageTimestamp = lastMessage?.timestamp ? safeNewDate(lastMessage.timestamp) : null;
  const displayTimestamp = lastMessageTimestamp || safeNewDate(user.lastActive);
  
  let lastMessageText = "You matched! Start a conversation.";
  if(lastMessage) {
      lastMessageText = `${lastMessage.senderId === currentUserId ? 'You: ' : ''}${lastMessage.text}`;
  }
  const isNewMatch = !lastMessage;

  return (
    <Link href={`/chat/${user.uid}`} className="block hover:bg-accent rounded-lg">
      <div className="flex items-center gap-4 p-3">
        <Avatar className="h-14 w-14 border-2 border-primary/20">
          <AvatarImage src={user.photos[0]} alt={user.name} data-ai-hint="person photo" />
          <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-semibold truncate text-base">{toProperCase(user.name)}</h3>
            <MembershipBadge membershipStatus={user.membershipStatus} />
          </div>
          <p className={cn("text-sm truncate", (unreadCount && unreadCount > 0) || isNewMatch ? "text-foreground font-medium" : "text-muted-foreground")}>{lastMessageText}</p>
        </div>
        <div className="flex flex-col items-end space-y-1 text-right self-start">
            <div className="text-xs text-muted-foreground whitespace-nowrap">
            {displayTimestamp ? formatDistanceToNow(displayTimestamp, { addSuffix: true }) : ''}
            </div>
            {unreadCount && unreadCount > 0 ? (
                <Badge className="h-5 w-5 p-0 flex items-center justify-center text-xs">{unreadCount > 9 ? '9+' : unreadCount}</Badge>
            ) : isNewMatch ? (
                <Badge className="bg-blue-500 hover:bg-blue-500/90 text-white">New</Badge>
            ) : null}
        </div>
      </div>
    </Link>
  );
};

const MatchGridItem = ({ user }: { user: User }) => {
    const lastActiveDate = safeNewDate(user.lastActive);
    return (
        <Link href={`/profile/${user.uid}`} className="block">
            <Card className="overflow-hidden h-full shadow-md hover:shadow-lg transition-shadow bg-card">
                <div className="relative aspect-[3/4] w-full">
                    <Image src={user.photos[0]} alt={user.name} fill objectFit="cover" data-ai-hint="person portrait"/>
                </div>
                <CardContent className="p-2 text-center">
                    <div className="flex items-center justify-center gap-1">
                        <p className="font-semibold truncate text-sm">{toProperCase(user.name)}</p>
                        <MembershipBadge membershipStatus={user.membershipStatus} />
                    </div>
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
  const [searchQuery, setSearchQuery] = useState("");
  
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get('tab') || 'matches';

  const handleTabChange = (value: string) => {
      router.replace(`${pathname}?tab=${value}`, { scroll: false });
  };
  
  const currentUserDocRef = useMemoFirebase(
    () => (authUser ? doc(firestore, 'users', authUser.uid) : null),
    [firestore, authUser]
  );
  const { data: currentUser, loading: currentUserLoading } = useDoc<User>(currentUserDocRef);
  
  // Query 1: Users that I have in my matches list
  const myMatchesQuery = useMemoFirebase(
    () => (firestore && currentUser && currentUser.matches?.length > 0 ? 
        query(collection(firestore, 'users'), where('uid', 'in', currentUser.matches)) 
        : null),
    [firestore, currentUser]
  );
  const { data: myMatchedUsers, loading: myMatchesLoading } = useCollection<User>(myMatchesQuery);
  
  // Query 2: Users that have ME in their matches list
  const matchedMeQuery = useMemoFirebase(
      () => (authUser ? query(collection(firestore, 'users'), where('matches', 'array-contains', authUser.uid)) : null),
      [firestore, authUser]
  );
  const { data: usersWhoMatchedMe, loading: matchedMeLoading } = useCollection<User>(matchedMeQuery);

  const chatsQuery = useMemoFirebase(
    () => (authUser ? query(collection(firestore, 'chats'), where('participants', 'array-contains', authUser.uid)) : null),
    [firestore, authUser]
  );
  const { data: chats, loading: chatsLoading } = useCollection<Chat>(chatsQuery);

  const isLoading = currentUserLoading || myMatchesLoading || matchedMeLoading || chatsLoading;

  const matchedUsers = useMemo(() => {
    if (!myMatchedUsers && !usersWhoMatchedMe) return [];
    const allMatches = new Map<string, User>();
    myMatchedUsers?.forEach(user => allMatches.set(user.uid, user));
    usersWhoMatchedMe?.forEach(user => allMatches.set(user.uid, user));
    return Array.from(allMatches.values());
  }, [myMatchedUsers, usersWhoMatchedMe]);

  const chatsMap = useMemo(() => {
    if (!chats) return new Map<string, Chat>();
    return new Map(chats.map(chat => [chat.id, chat]));
  }, [chats]);
  
  const sortedMatches = useMemo(() => {
    if (!matchedUsers || !chatsMap) return [];
    
    return [...matchedUsers].sort((a, b) => {
      const aChatId = authUser ? createChatId(authUser.uid, a.uid) : '';
      const bChatId = authUser ? createChatId(authUser.uid, b.uid) : '';
      const aChat = chatsMap.get(aChatId);
      const bChat = chatsMap.get(bChatId);

      const aTime = aChat?.lastMessage?.timestamp ? safeNewDate(aChat.lastMessage.timestamp)?.getTime() : safeNewDate(a.updatedAt)?.getTime() || 0;
      const bTime = bChat?.lastMessage?.timestamp ? safeNewDate(bChat.lastMessage.timestamp)?.getTime() : safeNewDate(b.updatedAt)?.getTime() || 0;

      return bTime - aTime;
    });
  }, [matchedUsers, chatsMap, authUser]);

  const filteredMatches = useMemo(() => {
    if (!sortedMatches || !currentUser) return [];
    
    const searchAndBlockedFiltered = sortedMatches.filter(user => {
      // Filter by search query
      const searchMatch = !searchQuery || user.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (!searchMatch) return false;

      // Filter by block status
      const isBlockedByMe = currentUser.blockedUsers?.includes(user.uid);
      const hasBlockedMe = user.blockedUsers?.includes(currentUser.uid);
      return !isBlockedByMe && !hasBlockedMe;
    });

    return searchAndBlockedFiltered;
  }, [sortedMatches, searchQuery, currentUser]);

  return (
    <div className="px-4">
      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-muted">
          <TabsTrigger value="matches">Matches</TabsTrigger>
          <TabsTrigger value="messages">Messages</TabsTrigger>
        </TabsList>
        <TabsContent value="messages" className="mt-4">
            <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search Messages..." 
                    className="pl-10 bg-card border-border" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <div className="flex flex-col divide-y divide-border">
              {isLoading ? <ListSkeleton /> : filteredMatches.length > 0 ? (
                filteredMatches.map(user => {
                  const chatId = authUser ? createChatId(authUser.uid, user.uid) : null;
                  const chat = chatId ? chatsMap.get(chatId) : null;
                  const unreadCount = (chat?.unreadCounts && authUser) ? chat.unreadCounts[authUser.uid] : 0;
                  return <MatchListItem key={user.uid} user={user} lastMessage={chat?.lastMessage} unreadCount={unreadCount} currentUserId={authUser?.uid} />;
                })
              ) : (
                <p className="p-8 text-center text-muted-foreground">
                    {searchQuery ? 'No matches found.' : 'No messages yet.'}
                </p>
              )}
            </div>
        </TabsContent>
        <TabsContent value="matches" className="mt-4">
          <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                  placeholder="Search Matches..." 
                  className="pl-10 bg-card border-border" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
              />
          </div>
          {isLoading ? <GridSkeleton /> : filteredMatches.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {filteredMatches.slice(0, visibleMatchesCount).map(user => <MatchGridItem key={user.uid} user={user} />)}
            </div>
            {visibleMatchesCount < filteredMatches.length && (
              <div className="text-center mt-6">
                  <Button onClick={() => setVisibleMatchesCount(prev => prev + 10)}>See More</Button>
              </div>
            )}
          </>
          ) : (
          <div className="text-center py-16">
              <p className="text-muted-foreground">
                  {searchQuery ? 'No matches found.' : 'No new matches yet. Keep swiping!'}
              </p>
          </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
