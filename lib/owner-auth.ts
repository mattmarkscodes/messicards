import 'server-only';
import { cookies } from 'next/headers';
export const ACCESS_COOKIE = 'mc_owner_access';
export const REFRESH_COOKIE = 'mc_owner_refresh';
export interface IdentityUser {
  id: string;
  email?: string;
  confirmed_at?: string;
  email_confirmed_at?: string;
}
export class OwnerAuthError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export function ownerConfigured() { return Boolean(process.env.OWNER_EMAIL?.trim()); }
export function identityBase() {
  const url = new URL(process.env.NETLIFY_IDENTITY_URL || 'https://www.messicards.com/.netlify/identity');
  if (url.protocol !== 'https:')
    throw new OwnerAuthError(503, 'Owner access is not configured correctly.');
  return url.toString().replace(/\/$/, '');
}
export function isOwner(user: IdentityUser) {
  const allowed = process.env.OWNER_EMAIL?.trim().toLowerCase();
  return Boolean(allowed && user.id && user.email?.toLowerCase() === allowed && (user.confirmed_at || user.email_confirmed_at));
}
export async function identityRequest(path: string, init: RequestInit = {}) {
  if (!ownerConfigured())
    throw new OwnerAuthError(503, 'Owner access has not been enabled yet.');
  try {
    const response = await fetch(`${identityBase()}${path}`, { ...init, redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(10000) });
    if (response.status >= 300 && response.status < 400)
      throw new OwnerAuthError(503, 'The Identity URL redirects. Set NETLIFY_IDENTITY_URL to your site’s primary HTTPS domain followed by /.netlify/identity, then redeploy.');
    return response;
  }
  catch (error) {
    if (error instanceof OwnerAuthError)
      throw error;
    throw new OwnerAuthError(502, 'The sign-in service is temporarily unavailable. Please try again.');
  }
}
export async function verifyOwnerToken(token: string): Promise<IdentityUser> {
  if (!token || token.length > 8000)
    throw new OwnerAuthError(401, 'Sign in to view private records.');
  // The Identity provider validates signature, issuer, expiry, and the live account.
  // Never authorize by decoding an unverified JWT or trusting browser metadata.
  const response = await identityRequest('/user', { headers: { Authorization: `Bearer ${token}` } });
  if (!response.ok)
    throw new OwnerAuthError(response.status >= 500 ? 502 : 401, 'Your session has ended. Please sign in again.');
  const user = await response.json() as IdentityUser;
  if (!isOwner(user))
    throw new OwnerAuthError(403, 'This account does not have owner access.');
  return user;
}
export async function requireOwner() {
  const jar = await cookies();
  return verifyOwnerToken(jar.get(ACCESS_COOKIE)?.value ?? '');
}
export function assertSameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin)
    throw new OwnerAuthError(403, 'This request is not allowed.');
}
export const privateHeaders = {
  'Cache-Control': 'private, no-store, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Netlify-CDN-Cache-Control': 'no-store',
  'Vary': 'Cookie',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
};
