"use client"

import { ArrowLeft, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { profiles } from '@/lib/data';
import { useRouter, useParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useState } from 'react';

const initialMessages = [
    { id: 1, sender: 'other', text: 'Hey, how are you?' },
    { id: 2, sender: 'me', text: 'I am good, thanks! How about you?' },
    { id: 3, sender: 'other', text: 'Doing great. Saw your profile, we have a lot in common.' },
    { id: 4, sender: 'me', text: 'Oh really? Like what?' },
];

export default function ChatPage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id as string;
  
  const user = profiles.find(p => p.uid === userId);
  
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState('');

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">User not found</div>
    );
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const messageToSend = {
      id: messages.length + 1,
      sender: 'me',
      text: newMessage.trim(),
    };

    setMessages([...messages, messageToSend]);
    setNewMessage('');

    // Simulate a reply
    setTimeout(() => {
        setMessages(prev => [...prev, {
            id: prev.length + 1,
            sender: 'other',
            text: 'That sounds interesting! Tell me more.'
        }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-screen bg-transparent">
      <header className="flex items-center p-4 border-b border-b-transparent sticky top-0 bg-[#EF4444] text-white z-10">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="hover:bg-white/10">
          <ArrowLeft />
        </Button>
        <Link href={`/profile/${user.uid}`} className="flex items-center flex-1 min-w-0 ml-4">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.photos[0]} alt={user.name} data-ai-hint="person photo"/>
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="ml-3 min-w-0">
            <h2 className="font-semibold truncate">{user.name}</h2>
            <p className="text-xs text-gray-200">Online</p>
          </div>
        </Link>
      </header>
      
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn('flex items-end gap-2', message.sender === 'me' ? 'justify-end' : 'justify-start')}
          >
            {message.sender === 'other' && <Avatar className="h-8 w-8"><AvatarImage src={user.photos[0]} data-ai-hint="person photo"/><AvatarFallback>{user.name.charAt(0)}</AvatarFallback></Avatar>}
            <div
              className={cn(
                'max-w-xs md:max-w-md p-3 rounded-2xl',
                message.sender === 'me'
                  ? 'bg-primary text-primary-foreground rounded-br-none'
                  : 'bg-muted rounded-bl-none'
              )}
            >
              <p>{message.text}</p>
            </div>
          </div>
        ))}
      </main>
      
      <footer className="p-4 border-t sticky bottom-0 bg-card">
        <form className="flex items-center gap-2" onSubmit={handleSendMessage}>
          <Input 
            placeholder="Type a message..." 
            className="flex-1"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <Button size="icon" type="submit">
            <Send />
          </Button>
        </form>
      </footer>
    </div>
  );
}
