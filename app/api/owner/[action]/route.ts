import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ACCESS_COOKIE, REFRESH_COOKIE, OwnerAuthError, assertSameOrigin, identityRequest, ownerConfigured, privateHeaders, requireOwner, verifyOwnerToken } from '@/lib/owner-auth';
import { getOwnerRecords } from '@/lib/owner-records';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
type Context = {
  params: Promise<{
    action: string;
  }>;
};
function json(body: unknown, status = 200) { return NextResponse.json(body, { status, headers: privateHeaders }); }
function fail(error: unknown) { return error instanceof OwnerAuthError ? json({ error: error.message }, error.status) : json({ error: 'Private records are temporarily unavailable.' }, 503); }
function clearSession(response: NextResponse) {
  for (const [name, path] of [[ACCESS_COOKIE, '/'], [REFRESH_COOKIE, '/api/owner']] as const)
    response.cookies.set(name, '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path, maxAge: 0 });
  return response;
}
async function openSession(response: Response, flow: 'login' | 'verify' = 'login') {
  if (!response.ok)
    throw new OwnerAuthError(
      response.status === 429 ? 429 : response.status >= 500 ? 502 : flow === 'verify' ? 400 : 401,
      response.status === 429 ? 'Too many sign-in attempts. Please try again later.'
        : response.status >= 500 ? 'The sign-in service is temporarily unavailable. Please try again.'
          : flow === 'verify' ? 'Unable to set your password with this email link. Request a fresh invitation or recovery email and try again.'
            : 'Unable to sign in. Check your details or request a recovery email.',
    );
  const tokens = await response.json() as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
  };
  if (!tokens.access_token || !tokens.refresh_token)
    throw new OwnerAuthError(502, 'The sign-in service returned an incomplete session.');
  await verifyOwnerToken(tokens.access_token);
  const result = json({ authenticated: true });
  const options = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' as const };
  result.cookies.set(ACCESS_COOKIE, tokens.access_token, { ...options, path: '/', maxAge: Math.min(tokens.expires_in ?? 3600, 3600) });
  result.cookies.set(REFRESH_COOKIE, tokens.refresh_token, { ...options, path: '/api/owner', maxAge: 60 * 60 * 24 * 30 });
  return result;
}
export async function GET(_request: Request, context: Context) {
  const { action } = await context.params;
  if (action !== 'session')
    return json({ error: 'Not found.' }, 404);
  if (!ownerConfigured())
    return json({ authenticated: false, configured: false });
  try {
    await requireOwner();
    return json({ authenticated: true, configured: true, records: getOwnerRecords() });
  }
  catch (error) {
    return fail(error);
  }
}
export async function POST(request: Request, context: Context) {
  try {
    assertSameOrigin(request);
    const { action } = await context.params;
    if (action === 'logout') {
      const token = (await cookies()).get(ACCESS_COOKIE)?.value;
      if (token && ownerConfigured())
        await identityRequest('/logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } }).catch(() => undefined);
      return clearSession(json({ authenticated: false }));
    }
    if (!ownerConfigured())
      throw new OwnerAuthError(503, 'Owner access has not been enabled yet.');
    if (action === 'refresh') {
      const token = (await cookies()).get(REFRESH_COOKIE)?.value;
      if (!token)
        return clearSession(json({ error: 'Please sign in.' }, 401));
      const response = await identityRequest('/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: token }).toString() });
      try {
        return await openSession(response);
      }
      catch (error) {
        return clearSession(fail(error));
      }
    }
    const text = await request.text();
    if (text.length > 12000)
      throw new OwnerAuthError(413, 'Request is too large.');
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(text);
    }
    catch {
      throw new OwnerAuthError(400, 'Invalid request.');
    }
    if (action === 'login') {
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const password = typeof body.password === 'string' ? body.password : '';
      if (!email || !password)
        throw new OwnerAuthError(400, 'Enter your email and password.');
      if (email.toLowerCase() !== process.env.OWNER_EMAIL?.trim().toLowerCase())
        throw new OwnerAuthError(401, 'Unable to sign in. Check your details or request a recovery email.');
      return await openSession(await identityRequest('/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'password', username: email, password }).toString() }));
    }
    if (action === 'recover') {
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      if (email.toLowerCase() === process.env.OWNER_EMAIL?.trim().toLowerCase()) {
        const response = await identityRequest('/recover', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
        if (!response.ok)
          throw new OwnerAuthError(502, 'Unable to send a recovery email right now.');
      }
      return json({ message: 'If this is the owner account, a recovery email is on its way.' });
    }
    if (action === 'verify') {
      if (typeof body.token !== 'string' || !body.token || typeof body.password !== 'string' || body.password.length < 12 || !['signup', 'recovery'].includes(String(body.type)))
        throw new OwnerAuthError(400, 'Use the email link and choose a password with at least 12 characters.');
      const response = await identityRequest('/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: body.type, token: body.token, password: body.password }) });
      return await openSession(response, 'verify');
    }
    return json({ error: 'Not found.' }, 404);
  }
  catch (error) {
    return fail(error);
  }
}
