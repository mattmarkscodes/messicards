'use client';
import { useEffect } from 'react';
/** Identity email links may land on the canonical home page by default. */
export function IdentityCallback() {
  useEffect(() => {
    if (window.location.pathname === '/owner')
      return;
    const hash = new URLSearchParams(window.location.hash.slice(1));
    if (hash.has('invite_token') || hash.has('recovery_token'))
      window.location.replace('/owner' + window.location.hash);
  }, []);
  return null;
}
