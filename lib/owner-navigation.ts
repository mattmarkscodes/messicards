export const OWNER_ACCESS_PATH = '/10';

/** Default Identity emails land on the homepage; old sign-in paths stay retired. */
export function ownerCallbackDestination(pathname: string, hash: string): string | null {
  if (pathname !== '/') return null;
  const parameters = new URLSearchParams(hash.replace(/^#/, ''));
  if (!parameters.get('invite_token') && !parameters.get('recovery_token')) return null;
  return OWNER_ACCESS_PATH + hash;
}
