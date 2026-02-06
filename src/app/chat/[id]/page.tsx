"use client"

import { ArrowLeft, Send, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter, useParams } from 'next/navigation';
import { cn, toProperCase, safeNewDate, createChatId, sanitizeInput } from '@/lib/utils';
import Link from 'next/link';
import { useState, useMemo, useEffect, useRef } from 'react';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, query, orderBy, updateDoc } from 'firebase/firestore';
import type { User, ChatMessage } from '@/lib/types';
import { sendMessage } from '@/firebase/firestore/chat';
import { formatDistanceToNow } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { MembershipBadge } from '@/components/shared/MembershipBadge';

export default function ChatPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const otherUserId = params.id as string;
  
  const { user: authUser, loading: authLoading } = useUser();
  const firestore = useFirestore();
  
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isSending, setIsSending] = useState(false);

  const otherUserDocRef = useMemoFirebase(
    () => (firestore && otherUserId ? doc(firestore, 'users', otherUserId) : null),
    [firestore, otherUserId]
  );
  const { data: otherUser, loading: otherUserLoading } = useDoc<User>(otherUserDocRef);

  const chatId = useMemoFirebase(
    () => (authUser ? createChatId(authUser.uid, otherUserId) : null),
    [authUser, otherUserId]
  );

  const messagesQuery = useMemoFirebase(
    () => (firestore && chatId ? query(collection(firestore, 'chats', chatId, 'messages'), orderBy('timestamp', 'asc')) : null),
    [firestore, chatId]
  );
  const { data: messages, loading: messagesLoading } = useCollection<ChatMessage>(messagesQuery);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!firestore || !chatId || !authUser?.uid) return;

    const resetUnreadCount = async () => {
        const chatRef = doc(firestore, 'chats', chatId);
        try {
            await updateDoc(chatRef, {
                [`unreadCounts.${authUser.uid}`]: 0
            });
        } catch (error: any) {
            if (error.code !== 'not-found') {
                console.warn("Could not reset unread count, chat doc likely doesn't exist yet.");
            }
        }
    };

    resetUnreadCount();
  }, [firestore, chatId, authUser?.uid]);

  if (authLoading || otherUserLoading) {
    return (
      <div className="flex flex-col h-full bg-transparent">
        <header className="flex items-center p-4 border-b border-white/10 sticky top-0 bg-transparent text-white z-10">
          <Skeleton className="h-10 w-10" />
          <div className="ml-4 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </header>
        <div className="flex-1 p-4" />
      </div>
    );
  }

  if (!otherUser) {
    return (
      <div className="flex items-center justify-center min-h-screen">User not found</div>
    );
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '' || !chatId || !authUser || isSending) return;

    const originalMessage = newMessage;
    const textToSend = sanitizeInput(newMessage, { maxLength: 1000 });
    
    setNewMessage('');
    setIsSending(true);

    if (textToSend === '') {
      setIsSending(false);
      setNewMessage(originalMessage); // put original back
      toast({
        variant: 'destructive',
        title: 'Invalid Message',
        description: 'Your message could not be sent as it was empty or contained only invalid characters.',
      });
      return;
    }

    try {
      await sendMessage(firestore, chatId, authUser.uid, otherUserId, textToSend);
      scrollToBottom();
    } catch (error) {
      console.error("Error sending message:", error);
      setNewMessage(originalMessage); // Re-add original message to input on failure
      toast({
        variant: 'destructive',
        title: 'Send Error',
        description: 'Could not send your message. Please try again.',
      });
    } finally {
        setIsSending(false);
    }
  };
  
  const lastActiveDate = safeNewDate(otherUser.lastActive);

  return (
    <div className="flex flex-col h-full bg-transparent">
      <header className="flex items-center p-4 border-b border-white/10 sticky top-0 bg-transparent text-white z-10">
        <Button variant="ghost" size="icon" onClick={() => router.push('/matches?tab=messages')} className="hover:bg-white/10">
          <ArrowLeft />
        </Button>
        <Link href={`/profile/${otherUser.uid}`} className="flex items-center flex-1 min-w-0 ml-4">
          <Avatar className="h-10 w-10">
            <AvatarImage src={otherUser.photos[0]} alt={otherUser.name} data-ai-hint="person photo"/>
            <AvatarFallback>{otherUser.name.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="ml-3 min-w-0 flex-1">
            <div className="flex items-center gap-2">
                <h2 className="font-semibold truncate">{toProperCase(otherUser.name)}</h2>
                <MembershipBadge membershipStatus={otherUser.membershipStatus} />
            </div>
            {lastActiveDate && (
                <p className="text-xs text-gray-200">
                    Active {formatDistanceToNow(lastActiveDate, { addSuffix: true })}
                </p>
            )}
          </div>
        </Link>
      </header>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messagesLoading ? (
            <div className="flex justify-center items-center h-full">
                <p>Loading messages...</p>
            </div>
        ) : messages && messages.length > 0 ? (
          messages.map((message) => (
            <div
              key={message.id}
              className={cn('flex items-end gap-2', message.senderId === authUser?.uid ? 'justify-end' : 'justify-start')}
            >
              {message.senderId !== authUser?.uid && <Avatar className="h-8 w-8"><AvatarImage src={otherUser.photos[0]} data-ai-hint="person photo"/><AvatarFallback>{otherUser.name.charAt(0).toUpperCase()}</AvatarFallback></Avatar>}
              <div
                className={cn(
                  'max-w-xs md:max-w-md p-3 rounded-2xl',
                  message.senderId === authUser?.uid
                    ? 'bg-primary text-primary-foreground rounded-br-none'
                    : 'bg-muted rounded-bl-none'
                )}
              >
                <p>{message.text}</p>
              </div>
            </div>
          ))
        ) : (
            <div className="flex justify-center items-center h-full">
                <p className="text-muted-foreground">No messages yet. Say hello!</p>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <footer className="p-4 border-t sticky bottom-0 bg-card">
        <form className="flex items-center gap-2" onSubmit={handleSendMessage}>
          <Input 
            placeholder="Type a message..." 
            className="flex-1"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            disabled={!authUser || isSending}
          />
          <Button size="icon" type="submit" disabled={!authUser || !newMessage.trim() || isSending}>
            {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send />}
          </Button>
        </form>
      </footer>
    </div>
  );
}
