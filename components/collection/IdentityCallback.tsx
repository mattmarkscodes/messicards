'use client';
import { useEffect } from 'react';
import { ownerCallbackDestination } from '@/lib/owner-navigation';
/** Identity email links may land on the canonical home page by default. */
export function IdentityCallback() {
  useEffect(() => {
    const destination = ownerCallbackDestination(window.location.pathname, window.location.hash);
    if (destination) window.location.replace(destination);
  }, []);
  return null;
}
