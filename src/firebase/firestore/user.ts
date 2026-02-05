
'use client';
import {
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
  Firestore,
  DocumentData,
  WithFieldValue,
  writeBatch,
  getDoc,
  arrayUnion,
  arrayRemove,
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';
import type { User } from '@/lib/types';

// Helper to handle Firestore permission errors consistently
function handleFirestoreError(
  serverError: any,
  path: string,
  operation: 'write' | 'update' | 'create' | 'delete',
  requestResourceData: any
) {
  const permissionError = new FirestorePermissionError({
    path,
    operation,
    requestResourceData,
  });
  errorEmitter.emit('permission-error', permissionError);
  throw serverError;
}

export function saveUserProfile(
  firestore: Firestore,
  uid: string,
  profileData: WithFieldValue<DocumentData>
): Promise<void> {
  const userRef = doc(firestore, 'users', uid);
  const dataToSave = {
    ...profileData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastActive: serverTimestamp(),
  };

  return setDoc(userRef, dataToSave, { merge: true }).catch((serverError) =>
    handleFirestoreError(serverError, userRef.path, 'write', dataToSave)
  );
}

export function updateUserProfile(
  firestore: Firestore,
  uid: string,
  profileData: WithFieldValue<DocumentData>
): Promise<void> {
  const userRef = doc(firestore, 'users', uid);
  const dataToSave = {
    ...profileData,
    updatedAt: serverTimestamp(),
  };

  return updateDoc(userRef, dataToSave).catch((serverError) =>
    handleFirestoreError(serverError, userRef.path, 'update', dataToSave)
  );
}

export async function sendInterestAndCheckForMatch(
  firestore: Firestore,
  currentUser: User,
  likedUser: User
): Promise<{ match: boolean }> {
  if (!currentUser || !likedUser) {
    throw new Error('Invalid user data provided.');
  }

  const batch = writeBatch(firestore);
  const currentUserRef = doc(firestore, 'users', currentUser.uid);
  const likedUserRef = doc(firestore, 'users', likedUser.uid);

  // 1. Add likedUser to currentUser's interestsSent list
  batch.update(currentUserRef, {
    interestsSent: arrayUnion(likedUser.uid),
    updatedAt: serverTimestamp(),
    lastActive: serverTimestamp(),
  });

  // 2. Check if the likedUser has already sent an interest to the currentUser
  if (likedUser.interestsSent?.includes(currentUser.uid)) {
    // It's a match!
    // Add each other to the 'matches' array for both users
    batch.update(currentUserRef, {
      matches: arrayUnion(likedUser.uid),
    });
    batch.update(likedUserRef, {
      matches: arrayUnion(currentUser.uid),
    });

    await batch.commit();
    return { match: true };
  } else {
    // Not a match yet, just commit the interest sent
    await batch.commit();
    return { match: false };
  }
}

export function updateUserLastActive(firestore: Firestore, uid: string): void {
  const userRef = doc(firestore, 'users', uid);
  updateDoc(userRef, {
    lastActive: serverTimestamp(),
  }).catch((err) => {
    // Fail silently for this background task.
    if (err.code === 'permission-denied') {
      const permissionError = new FirestorePermissionError({
        path: userRef.path,
        operation: 'update',
        requestResourceData: { lastActive: 'server_timestamp' },
      });
      errorEmitter.emit('permission-error', permissionError);
      console.error(permissionError); // Log for developer
    } else if (err.code !== 'not-found') {
      console.warn(`Could not update last active time for user ${uid}:`, err.message);
    }
  });
}

export async function blockUser(
  firestore: Firestore,
  currentUserId: string,
  userIdToBlock: string
): Promise<void> {
  const currentUserRef = doc(firestore, 'users', currentUserId);
  const blockedUserRef = doc(firestore, 'users', userIdToBlock);
  
  const batch = writeBatch(firestore);

  // Add to current user's blocked list & clean up connections
  batch.update(currentUserRef, {
    blockedUsers: arrayUnion(userIdToBlock),
    matches: arrayRemove(userIdToBlock),
    interestsSent: arrayRemove(userIdToBlock)
  });
  
  // Remove current user from blocked user's matches & interestsSent list
  batch.update(blockedUserRef, {
     matches: arrayRemove(currentUserId),
     interestsSent: arrayRemove(currentUserId)
  });

  return batch.commit().catch((serverError) => {
    handleFirestoreError(serverError, currentUserRef.path, 'update', { blockedUser: userIdToBlock });
    // We only need to throw one error, even if multiple operations fail.
  });
}
