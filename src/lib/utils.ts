

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { User } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function sanitizeInput(input: string, { maxLength = 500 } = {}): string {
  if (!input) return '';
  // 1. Remove HTML-like tags
  const withoutHtml = input.replace(/<[^>]*>?/gm, '');
  // 2. Trim whitespace
  const trimmed = withoutHtml.trim();
  // 3. Limit length
  const truncated = trimmed.slice(0, maxLength);
  return truncated;
}


export function optimizeImage(file: File, maxSizeMB: number = 1): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            if (!event.target?.result) {
                return reject(new Error("Failed to read file."));
            }
            const img = new Image();
            img.src = event.target.result as string;
            img.onload = () => {
                // If image is already small enough to result in a data URI under 1MB, return it.
                // Base64 encoding adds ~33% to the size, so we check against 0.75MB to be safe.
                if (file.size <= (maxSizeMB * 1024 * 1024 * 0.75)) {
                    resolve(img.src);
                    return;
                }

                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    return reject(new Error('Failed to get canvas context'));
                }

                const MAX_DIMENSION = 1024;
                let { width, height } = img;

                if (width > height) {
                    if (width > MAX_DIMENSION) {
                        height *= MAX_DIMENSION / width;
                        width = MAX_DIMENSION;
                    }
                } else {
                    if (height > MAX_DIMENSION) {
                        width *= MAX_DIMENSION / height;
                        height = MAX_DIMENSION;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                ctx.drawImage(img, 0, 0, width, height);

                // Use webp for better compression. 0.8 is a good quality setting.
                resolve(canvas.toDataURL('image/webp', 0.8));
            };
            img.onerror = reject;
        };
        reader.onerror = reject;
    });
}

export function getAgeColor(age: number): string {
  const minAge = 18;
  const maxAge = 60;
  // Clamp age between min and max
  const clampedAge = Math.max(minAge, Math.min(age, maxAge));

  // Map age [18, 60] to hue [120 (green), 0 (red)]
  const hue = 120 - ((clampedAge - minAge) / (maxAge - minAge)) * 120;
  
  // Using 90% saturation and 55% lightness for good visibility on dark background
  return `hsl(${hue}, 90%, 55%)`;
}

export function toProperCase(str: string | undefined): string {
    if (!str) return '';
    const acronyms = ['HR', 'NGO', 'AI', 'PR', 'USA', 'UK', 'UAE'];
    return str
        .replace(/-/g, ' ')
        .split(' ')
        .map(word => {
            const upperWord = word.toUpperCase();
            if (acronyms.includes(upperWord)) {
                return upperWord;
            }
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join(' ');
}

export function dataURItoBlob(dataURI: string): Blob {
    const byteString = atob(dataURI.split(',')[1]);
    const mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0];
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
    }
    return new Blob([ab], { type: mimeString });
}

export function safeNewDate(dateValue: any): Date | null {
  if (!dateValue) return null;
  // If it's a Firestore Timestamp object with a toDate method
  if (typeof dateValue.toDate === 'function') {
    return dateValue.toDate();
  }
  // If it's already a Date object, a valid date string, or a number (milliseconds)
  const d = new Date(dateValue);
  if (isNaN(d.getTime())) {
    // Return null for invalid dates
    return null;
  }
  return d;
}


export const createChatId = (uid1: string, uid2: string) => {
  return uid1 < uid2 ? `${uid1}_${uid2}` : `${uid2}_${uid1}`;
};

export const calculateProfileCompletion = (user: User | null): number => {
    if (!user) return 0;

    let score = 60; // Base score for completing onboarding

    if (user.bio && user.bio !== 'Welcome to my profile! Please edit me.') {
        score += 10;
    }

    if (user.interests && user.interests.length > 0) {
        score += 10;
    }

    if (user.photos && user.photos.length > 1) {
        score += 10;
    }

    if (user.isPhotoVerified) {
        score += 10;
    }

    return Math.min(score, 100);
};

export const isNavItemActive = (pathname: string, href: string) => {
    if (href === '/home') return pathname === href;
    if (href === '/matches' && pathname.startsWith('/chat')) return true;
    return pathname.startsWith(href);
};
