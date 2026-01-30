'use client';

import {
  type ReactNode,
  useState,
  useEffect,
} from 'react';
import { initializeFirebase } from './index';
import { FirebaseProvider, type FirebaseContextValue } from './provider';
import { FirebaseErrorListener } from '@/components/shared/FirebaseErrorListener';

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const [firebase, setFirebase] = useState<FirebaseContextValue | null>(null);

  useEffect(() => {
    const instances = initializeFirebase();
    setFirebase(instances);
  }, []);

  if (!firebase) {
    return null; // Or a loading spinner
  }

  return (
    <FirebaseProvider value={firebase}>
      {children}
      <FirebaseErrorListener />
    </FirebaseProvider>
  );
}
