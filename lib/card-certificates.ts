import type { CollectionCard } from './collection-types';

type CertificateCard = Pick<CollectionCard, 'condition' | 'gradingCompany' | 'certNumber' | 'certUrl'>;

/** Keep PSA links on the official site and tied to the displayed certificate. */
export function getPsaCertUrl(card: CertificateCard): string | null {
  const number = card.certNumber?.trim();
  if (card.condition !== 'graded' || !['PSA', 'PSA/DNA', 'PSA/DNA Auto'].includes(card.gradingCompany ?? '') || !number || !/^\d{6,12}$/.test(number))
    return null;
  try {
    const url = new URL(card.certUrl?.trim() || `https://www.psacard.com/cert/${number}/psa`);
    if (!['https://www.psacard.com', 'https://psacard.com'].includes(url.origin) || url.username || url.password)
      return null;
    if (!new RegExp(`^/cert/${number}(?:/(?:psa|dna))?/?$`, 'i').test(url.pathname))
      return null;
    return url.href;
  }
  catch {
    return null;
  }
}
