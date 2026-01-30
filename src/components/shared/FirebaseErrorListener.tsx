'use client';
import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

export function FirebaseErrorListener() {
    const { toast } = useToast();

    useEffect(() => {
        const handlePermissionError = (error: FirestorePermissionError) => {
            console.error(error); // For dev visibility

            toast({
                variant: 'destructive',
                title: 'Permission Error',
                description: 'An operation was blocked by security rules. Check console for details.',
            });

            // Throw to trigger Next.js error overlay in development
            if (process.env.NODE_ENV === 'development') {
                throw error;
            }
        };

        errorEmitter.on('permission-error', handlePermissionError);

        return () => {
            errorEmitter.off('permission-error', handlePermissionError);
        };
    }, [toast]);

    return null;
}
