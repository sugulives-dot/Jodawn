'use client';
import {
  collection,
  serverTimestamp,
  doc,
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
  const newMessageRef = doc(messagesColRef); // Generate ID client-side for batch

  const batch = writeBatch(firestore);

  // 1. Create the new message document
  const messageData: Omit<ChatMessage, 'id'> = {
    senderId,
    text,
    timestamp: serverTimestamp(),
  };
  batch.set(newMessageRef, messageData);

  // 2. Update the parent chat document's core info
  const chatCoreData = {
    participants: [senderId, receiverId],
    lastMessage: {
      text,
      timestamp: serverTimestamp(),
      senderId,
    },
  };
  // Use set with merge to create the chat doc if it's the first message
  batch.set(chatDocRef, chatCoreData, { merge: true });
  
  // 3. Atomically increment the unread count using a separate update operation.
  // This ensures dot notation is handled correctly to update the map field.
  batch.update(chatDocRef, {
      [`unreadCounts.${receiverId}`]: increment(1)
  });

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
