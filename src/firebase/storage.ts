'use client';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
  type FirebaseStorage,
} from 'firebase/storage';

export async function uploadProfilePhoto(
  storage: FirebaseStorage,
  userId: string,
  file: Blob
): Promise<string> {
  const filePath = `profile_photos/${userId}/${Date.now()}-${Math.round(Math.random() * 1E9)}.webp`;
  const storageRef = ref(storage, filePath);
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  return downloadURL;
}

export async function deleteProfilePhoto(
  storage: FirebaseStorage,
  photoUrl: string
): Promise<void> {
  if (!photoUrl.startsWith('gs://') && !photoUrl.startsWith('https://firebasestorage.googleapis.com')) {
    console.warn(`'${photoUrl}' is not a valid Firebase Storage URL. Skipping delete.`);
    return;
  }
  
  try {
    const photoRef = ref(storage, photoUrl);
    await deleteObject(photoRef);
  } catch (error: any) {
    // A file-not-found error is okay, it means it might have been already deleted
    // or the URL was invalid for some reason.
    if (error.code === 'storage/object-not-found') {
      console.log(`Photo not found in storage, skipping deletion: ${photoUrl}`);
    } else {
      console.error('Error deleting photo from storage:', error);
      throw error; // Re-throw other errors
    }
  }
}
