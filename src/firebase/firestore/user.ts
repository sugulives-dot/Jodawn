'use client';
import {
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
  Firestore,
  DocumentData,
  WithFieldValue,
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

export function saveUserProfile(
  firestore: Firestore,
  uid: string,
  profileData: WithFieldValue<DocumentData>
) {
  const userRef = doc(firestore, 'users', uid);
  const dataToSave = {
    ...profileData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  setDoc(userRef, dataToSave, { merge: true }).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: userRef.path,
      operation: 'write',
      requestResourceData: dataToSave,
    });
    errorEmitter.emit('permission-error', permissionError);
  });
}

export function updateUserProfile(
  firestore: Firestore,
  uid: string,
  profileData: WithFieldValue<DocumentData>
) {
  const userRef = doc(firestore, 'users', uid);
  const dataToSave = {
    ...profileData,
    updatedAt: serverTimestamp(),
  };

  updateDoc(userRef, dataToSave).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: userRef.path,
      operation: 'update',
      requestResourceData: dataToSave,
    });
    errorEmitter.emit('permission-error', permissionError);
  });
}
