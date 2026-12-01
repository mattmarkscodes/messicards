import type { CollectionCard } from '@/lib/collection-types';
import { getPsaCertUrl } from '@/lib/card-certificates';

export function CardCertificate({ card }: { card: CollectionCard }) {
  const number = card.certNumber?.trim();
  if (card.condition !== 'graded' || !number)
    return null;
  const url = getPsaCertUrl(card);
  return <div>
    <dt>CERT</dt>
    <dd>{url ? <a className="terminal-cert-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={`View PSA certificate ${number} (opens in a new tab)`}>{number}</a> : number}</dd>
  </div>;
}
