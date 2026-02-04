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
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';
import type { User } from '@/lib/types';

export function saveUserProfile(
  firestore: Firestore,
  uid: string,
  profileData: WithFieldValue<DocumentData>
): Promise<void> {
  const userRef = doc(firestore, 'users', uid);
  const dataToSave = {
    ...profileData,
    // Timestamps are handled by serverTimestamp, no need to set here
  };

  return setDoc(userRef, dataToSave, { merge: true }).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: userRef.path,
      operation: 'write',
      requestResourceData: dataToSave,
    });
    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  });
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

  return updateDoc(userRef, dataToSave).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: userRef.path,
      operation: 'update',
      requestResourceData: dataToSave,
    });
    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  });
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
