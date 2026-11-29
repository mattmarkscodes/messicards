import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCollection } from '@/lib/collection';
import { SiteHeader, SiteFooter } from '@/components/collection/SiteHeader';
import { CardGallery } from '@/components/collection/CardGallery';
import { PrivateCardDetails } from '@/components/collection/OwnerAccess';
import { Icon } from '@/components/collection/Icons';
import { CollectionBackLink } from '@/components/collection/CollectionBackLink';
export function generateStaticParams() { return getCollection().map(c => ({ slug: c.slug })); }
export async function generateMetadata({ params }: {
  params: Promise<{
    slug: string;
  }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const card = getCollection().find(c => c.slug === slug);
  return card ? { title: card.title, description: card.purpose, openGraph: { title: card.title, description: card.purpose, images: card.frontImage ? [card.frontImage] : [] } } : {};
}
export default async function CardPage({ params, searchParams }: {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    owner?: string;
  }>;
}) {
  const { slug } = await params;
  const { owner } = await searchParams;
  const cards = getCollection();
  const card = cards.find(c => c.slug === slug);
  if (!card)
    notFound();
  const position = cards.findIndex(c => c.id === card.id);
  const previous = cards[position - 1];
  const next = cards[position + 1];
  return <>
    <SiteHeader />
    <main id="main-content" className="detail-main wrap">
      <CollectionBackLink owner={owner === '1'} />
      <div className="detail-layout">
        <CardGallery card={card} />
        <div className="detail-copy">
          <p className="eyebrow">{card.season} <span className="eyebrow-separator">/</span> {card.club === 'argentina' ? 'ARGENTINA' : card.club === 'barcelona' ? 'FC BARCELONA' : card.club === 'psg' ? 'PARIS SAINT-GERMAIN' : 'INTER MIAMI'}</p>
          <h1>{card.shortTitle}</h1>
          <div className="detail-badges">
            <span className="detail-grade">{card.gradeLabel.replace(/\s*\(.*\)/, '')}</span>{card.grail && <span className="detail-grail">Collection grail</span>}{card.tags.filter(t => t !== 'One of one').map(t => <span key={t}>{t}</span>)}</div>
          <p className="detail-purpose">{card.purpose}</p>
          <dl className="spec-list">
            <div>
              <dt>Season / release</dt>
              <dd>{card.season}</dd>
            </div>
            <div>
              <dt>Set</dt>
              <dd>{card.set}</dd>
            </div>{card.cardNumber && <div>
              <dt>Card number</dt>
              <dd>#{card.cardNumber}</dd>
            </div>}<div>
              <dt>Condition</dt>
              <dd>{card.condition === 'graded' ? card.gradeLabel.replace(/\s*\(.*\)/, '') : 'Raw'}</dd>
            </div>{card.serial && <div>
              <dt>Numbered</dt>
              <dd>{card.serial === '1/1' ? 'One of one' : `To ${card.serial.slice(1)}`}</dd>
            </div>}<div>
              <dt>Chapter</dt>
              <dd>{card.era}</dd>
            </div>
          </dl>
          <section className="population-panel" aria-labelledby="population-heading">
            <div>
              <p className="eyebrow" id="population-heading">{card.population?.kind === 'autograph' ? 'AUTOGRAPH POPULATION' : 'GRADING POPULATION'}</p>{card.population ? <div className="population-metrics">
                <div>
                  <strong>{card.population.atGrade ?? '—'}</strong>
                  <span>At {card.gradingCompany} {card.grade}</span>
                </div>
                <div>
                  <strong>{card.population.tens ?? (card.grade === '10' && card.population.kind === 'card' ? card.population.atGrade : '—')}</strong>
                  <span>PSA 10</span>
                </div>
                <div>
                  <strong>{card.population.total ?? '—'}</strong>
                  <span>All grades</span>
                </div>
              </div> : <p className="population-unrecorded">Population not recorded.</p>}</div>{card.population && <p className="population-note">{card.population.asOf ? `Recorded ${card.population.asOf}.` : 'Historical snapshot · date not recorded.'} Unrecorded counts are shown as a dash.</p>}</section>
          {card.description && <details className="card-story">
            <summary>The story behind the card <Icon name="plus" width="17" height="17" />
            </summary>
            <p>{card.description}</p>
          </details>}
          {owner === '1' && <PrivateCardDetails cardId={card.id} />}
        </div>
      </div>
      <nav className="card-pagination" aria-label="Browse cards">{previous ? <Link href={`/cards/${previous.slug}${owner ? '?owner=1' : ''}`}>
        <span>Previous card</span>
        <strong>{previous.season} · {previous.shortTitle}</strong>
      </Link> : <span />}{next && <Link href={`/cards/${next.slug}${owner ? '?owner=1' : ''}`}>
        <span>Next card</span>
        <strong>{next.season} · {next.shortTitle}</strong>
      </Link>}</nav>
    </main>
    <SiteFooter />
  </>;
}
