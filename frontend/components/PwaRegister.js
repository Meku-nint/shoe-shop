'use client';

import { useEffect } from 'react';

export default function PwaRegister() {
  useEffect(() => {
    const isLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || isLocalhost)) {
      navigator.serviceWorker.register('/sw.js').catch((error) => {
        console.error('Service worker registration failed:', error);
      });
    }
  }, []);

  return null;
}
