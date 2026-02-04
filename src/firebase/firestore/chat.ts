'use client';
import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  setDoc,
  Firestore,
  writeBatch,
  increment,
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';
import type { ChatMessage } from '@/lib/types';

export async function sendMessage(
  firestore: Firestore,
  chatId: string,
  senderId: string,
  receiverId: string,
  text: string
): Promise<void> {
  const messagesColRef = collection(firestore, 'chats', chatId, 'messages');
  const chatDocRef = doc(firestore, 'chats', chatId);

  const messageData: Omit<ChatMessage, 'id'> = {
    senderId,
    text,
    timestamp: serverTimestamp(),
  };

  const chatUpdateData: any = {
    participants: [senderId, receiverId],
    lastMessage: {
      text,
      timestamp: serverTimestamp(),
      senderId,
    },
    [`unreadCounts.${receiverId}`]: increment(1),
  };

  const batch = writeBatch(firestore);
  const newMessageRef = doc(messagesColRef);

  batch.set(newMessageRef, messageData);
  batch.set(chatDocRef, chatUpdateData, { merge: true });

  try {
    await batch.commit();
  } catch (serverError) {
    const permissionError = new FirestorePermissionError({
      path: `chats/${chatId}`,
      operation: 'write',
      requestResourceData: { message: text },
    });
    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  }
}
