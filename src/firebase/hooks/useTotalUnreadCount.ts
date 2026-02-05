'use client';

import { useMemo } from 'react';
import { useCollection, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc, query, where } from 'firebase/firestore';
import type { Chat, User } from '@/lib/types';
import { createChatId } from '@/lib/utils';

export function useTotalUnreadCount(userId?: string) {
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(
        () => (userId ? doc(firestore, 'users', userId) : null),
        [firestore, userId]
    );
    const { data: currentUser, loading: userLoading } = useDoc<User>(userDocRef);

    const chatsQuery = useMemoFirebase(
        () => (userId ? query(collection(firestore, 'chats'), where('participants', 'array-contains', userId)) : null),
        [firestore, userId]
    );
    const { data: chats, loading: chatsLoading } = useCollection<Chat>(chatsQuery);

    const totalUnreadCount = useMemo(() => {
        if (!userId || !currentUser?.matches || !chats) return 0;
        
        // 1. Calculate unread messages
        const unreadMessagesCount = chats.reduce((total, chat) => {
            const unread = chat.unreadCounts?.[userId] ?? 0;
            return total + unread;
        }, 0);

        // 2. Calculate new matches (matches without a corresponding chat document)
        const chatIds = new Set(chats.map(c => c.id));
        
        const newMatchesCount = currentUser.matches.reduce((total, matchId) => {
            const chatId = createChatId(userId, matchId);
            if (!chatIds.has(chatId)) {
                return total + 1;
            }
            return total;
        }, 0);

        return unreadMessagesCount + newMatchesCount;

    }, [chats, userId, currentUser]);

    return { totalUnreadCount, loading: userLoading || chatsLoading };
}
