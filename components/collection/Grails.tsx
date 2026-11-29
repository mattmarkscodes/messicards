import Image from 'next/image';
import Link from 'next/link';
import type { CollectionCard } from '@/lib/collection-types';
export function Grails({ cards }: {
  cards: CollectionCard[];
}) {
  const rookie = cards.find(c => c.grail === 'rookie');
  const one = cards.find(c => c.grail === 'one-of-one');
  return <section className="hero wrap" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow">
        <span className="blue-line" /> Lionel Messi · A personal collection</p>
      <h1 id="hero-title">The art of<br />
        <em>the pursuit.</em>
      </h1>
      <p className="hero-description">A collection built on purpose.<br />{' '}Early beginnings, beautiful designs, and the extraordinary few.</p>
      <a href="#collection" className="browse-link">Explore the collection <span className="browse-count">{cards.length}</span>
      </a>
      <div className="hero-footnote">
        <span>Barcelona to the world.</span>
        <span>2004 — {Math.max(...cards.map(c => c.year))}</span>
      </div>
    </div>
    <div className="grail-scene">
      <div className="scene-orbit orbit-one" />
      <div className="scene-orbit orbit-two" />
      <span className="scene-word" aria-hidden="true">MESSI</span>
      <p className="scene-label">THE CORNERSTONES</p>
      {rookie?.frontImage && <Link href={`/cards/${rookie.slug}`} className="grail grail-rookie" aria-label={`View ${rookie.title}`}>
        <Image src={rookie.frontImage} alt={rookie.title} width={300} height={505} priority sizes="(max-width: 600px) 38vw, 225px" />
      </Link>}
      {one?.frontImage && <Link href={`/cards/${one.slug}`} className="grail grail-crown" aria-label={`View ${one.title}`}>
        <Image src={one.frontImage} alt={one.title} width={300} height={505} priority sizes="(max-width: 600px) 38vw, 225px" />
      </Link>}
      <div className="grail-captions">
        <div>
          <strong>The beginning.</strong>
          <span>2004–05 · Megacracks 71 BIS</span>
        </div>
        <div>
          <strong>The only one.</strong>
          <span>Pitch Kings · Black 1/1</span>
        </div>
      </div>
      <span className="scene-bottom">Two cards. A world between them.</span>
    </div>
  </section>;
}
