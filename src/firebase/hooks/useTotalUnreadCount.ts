'use client';

import { useMemo } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Chat } from '@/lib/types';

export function useTotalUnreadCount(userId?: string) {
    const firestore = useFirestore();

    const chatsQuery = useMemoFirebase(
        () => (userId ? query(collection(firestore, 'chats'), where('participants', 'array-contains', userId)) : null),
        [firestore, userId]
    );
    const { data: chats, loading } = useCollection<Chat>(chatsQuery);

    const totalUnreadCount = useMemo(() => {
        if (!chats || !userId) return 0;
        
        return chats.reduce((total, chat) => {
            const unread = chat.unreadCounts?.[userId] ?? 0;
            return total + unread;
        }, 0);

    }, [chats, userId]);

    return { totalUnreadCount, loading };
}
