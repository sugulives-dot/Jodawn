'use client';

import { useState, useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';

export function ContentProtection() {
  const [isBlurred, setIsBlurred] = useState(false);

  useEffect(() => {
    // Disable right-click context menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // Handle visibility change to blur/unblur content
    const handleVisibilityChange = () => {
      setIsBlurred(document.hidden);
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Initial check in case the tab is already hidden when the component mounts
    if (document.hidden) {
        setIsBlurred(true);
    }

    // Cleanup listeners on component unmount
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <>
      {isBlurred && (
        <div className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-md flex flex-col items-center justify-center text-white p-4">
          <ShieldCheck className="w-16 h-16 mb-4" />
          <h2 className="text-xl font-semibold">Content is Protected</h2>
          <p className="text-center text-muted-foreground">Please return to this tab to continue viewing.</p>
        </div>
      )}
    </>
  );
}
