import BottomNav from '@/components/shared/BottomNav';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { profiles, currentUser } from '@/lib/data';
import type { User } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';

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

const NewMatchItem = ({ user }: { user: User }) => (
    <Link href={`/chat/${user.uid}`} className="flex flex-col items-center gap-2">
      <Avatar className="h-20 w-20 border-2 border-primary">
        <AvatarImage src={user.photos[0]} alt={user.name} data-ai-hint="person photo" />
        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <p className="font-semibold text-sm w-full text-center truncate">{user.name}</p>
    </Link>
);


export default function MatchesPage() {
  const matchedUsers = profiles.filter(p => currentUser.matches.includes(p.uid));
  const newMatches = matchedUsers.slice(0, 3);
  const allMessages = matchedUsers;

  return (
    <div className="min-h-screen bg-transparent">
        <header className="flex justify-between items-center p-4 bg-[#EF4444] text-white sticky top-0 z-10">
            <div className="w-10"></div>
            <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">Matches</h1>
            <div className="w-10"></div>
        </header>
        <main className="pb-16 pt-4">
          <div className="px-4">
            <Tabs defaultValue="messages" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-muted">
                <TabsTrigger value="messages">Messages</TabsTrigger>
                <TabsTrigger value="new">New Matches</TabsTrigger>
              </TabsList>
              <TabsContent value="messages" className="mt-4">
                  <div className="flex flex-col divide-y">
                    {allMessages.length > 0 ? (
                      allMessages.map(user => <MatchListItem key={user.uid} user={user} />)
                    ) : (
                      <p className="p-8 text-center text-muted-foreground">No messages yet.</p>
                    )}
                  </div>
              </TabsContent>
              <TabsContent value="new" className="mt-4">
                <Card>
                    <CardHeader>
                        <CardTitle>New Matches</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                        {newMatches.length > 0 ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                            {newMatches.map(user => <NewMatchItem key={user.uid} user={user} />)}
                        </div>
                        ) : (
                        <p className="py-8 text-center text-muted-foreground">No new matches. Keep swiping!</p>
                        )}
                    </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
        <BottomNav />
    </div>
  );
}
