import { getStorage, ref, uploadString, getDownloadURL } from 'firebase/storage';
import { type FirebaseApp } from 'firebase/app';

export const uploadImage = async (app: FirebaseApp, path: string, dataUrl: string): Promise<string> => {
    const storage = getStorage(app);
    const storageRef = ref(storage, path);
    await uploadString(storageRef, dataUrl, 'data_url');
    const downloadUrl = await getDownloadURL(storageRef);
    return downloadUrl;
};
