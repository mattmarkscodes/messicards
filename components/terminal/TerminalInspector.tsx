'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { CollectionCard, OwnerRecord } from '@/lib/collection-types';
import { Lightbox } from '@/components/ui/Lightbox';
import { cardPreviewPath } from '@/lib/card-images';
export function TerminalInspector({ card, side, onSide, onClose, onCommand, ownerRecord, isOwner }: {
  card: CollectionCard;
  side: number;
  onSide: (side: number) => void;
  onClose: () => void;
  onCommand: (command: string) => void;
  ownerRecord?: OwnerRecord;
  isOwner: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const images = [
    ...(card.frontImage ? [{ src: card.frontImage, alt: `${card.title} — front` }] : []),
    ...(card.backImage ? [{ src: card.backImage, alt: `${card.title} — back` }] : []),
    ...card.extraImages,
  ];
  const image = images[side] ?? images[0];
  useEffect(() => {
    const element = dialog.current;
    if (!element)
      return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    element.showModal();
    return () => { element.close(); document.body.style.overflow = previous; };
  }, []);
  const money = (value?: number) => value === undefined ? 'UNRECORDED' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  return <dialog ref={dialog} className="terminal-inspector" aria-labelledby="terminal-record-title" onCancel={event => { if (event.target !== event.currentTarget) return; event.preventDefault(); onClose(); }} onClick={event => {
    if (event.target === event.currentTarget)
      onClose();
  }} onKeyDown={event => {
    if (zoom || (event.target as HTMLElement).matches('input,textarea'))
      return;
    if (event.key === 'f' || event.key === 'ArrowRight') {
      event.preventDefault();
      onSide((side + 1) % Math.max(images.length, 1));
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onSide((side - 1 + images.length) % Math.max(images.length, 1));
    }
    if (event.key === 'j') {
      event.preventDefault();
      onCommand('next');
    }
    if (event.key === 'k') {
      event.preventDefault();
      onCommand('prev');
    }
  }}>
    <div className="terminal-inspector-chrome">
      <span>RECORD OPEN <span className="terminal-dim">/ {card.id}</span>
      </span>
      <button autoFocus onClick={onClose} aria-label="Close card record">ESC <span aria-hidden="true">×</span>
      </button>
    </div>
    <div className="terminal-inspector-body">
      <section className="terminal-artifact" aria-label="Card images">
        <div className="terminal-artifact-heading">
          <span>{side === 0 ? 'OBVERSE' : 'REVERSE'}</span>
          <span>{String(side + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
        </div>
        {image ? <button className="terminal-zoom-target" onClick={() => setZoom(true)} aria-label={`Enlarge ${side === 0 ? 'front' : 'back'} of ${card.title}`}>
          <Image unoptimized src={cardPreviewPath(image.src, 'detail')} alt={image.alt} width={450} height={760} priority  />
          <span>CLICK TO MAGNIFY</span>
        </button> : <p>IMAGE NOT INDEXED</p>}
        <div className="terminal-side-controls" role="group" aria-label="Card side">{images.map((item, index) => <button key={item.src} aria-pressed={side === index} onClick={() => onSide(index)}>{index === 0 ? 'FRONT' : index === 1 ? 'BACK' : `COPY ${Math.floor(index / 2) + 1} · ${index % 2 ? 'BACK' : 'FRONT'}`}</button>)}</div>
      </section>
      <section className="terminal-record-data">
        <p className="terminal-kicker">{card.season} / {card.club.toUpperCase()}{card.grail ? ' / PINNED' : ''}</p>
        <h2 id="terminal-record-title">{card.shortTitle}</h2>
        <div className="terminal-record-grade">
          <span>{card.gradeLabel.replace(/\s*\(.*\)/, '')}</span>{card.serial && <span>{card.serial === '1/1' ? 'ONE OF ONE' : `NUMBERED ${card.serial}`}</span>}</div>
        <p className="terminal-record-purpose">{card.purpose}</p>
        <dl className="terminal-specs">
          <div>
            <dt>STATUS</dt>
            <dd>OWNED / {card.condition.toUpperCase()}</dd>
          </div>
          <div>
            <dt>SET</dt>
            <dd>{card.set}</dd>
          </div>{card.cardNumber && <div>
            <dt>CARD</dt>
            <dd>#{card.cardNumber}</dd>
          </div>}<div>
            <dt>CHAPTER</dt>
            <dd>{card.era}</dd>
          </div>{card.tags.length > 0 && <div>
            <dt>ATTRIBUTES</dt>
            <dd>{card.tags.join(' / ')}</dd>
          </div>}</dl>
        <section className="terminal-population" aria-labelledby="terminal-population-title">
          <h3 id="terminal-population-title">{card.population?.kind === 'autograph' ? 'AUTOGRAPH POPULATION' : 'GRADING POPULATION'}</h3>
          <div className="terminal-population-grid">
            <div>
              <strong>{card.population?.atGrade ?? '—'}</strong>
              <span>AT GRADE</span>
            </div>
            <div>
              <strong>{card.population?.tens ?? (card.grade === '10' && card.population?.kind === 'card' ? card.population.atGrade : '—')}</strong>
              <span>CARD PSA 10</span>
            </div>
            <div>
              <strong>{card.population?.total ?? '—'}</strong>
              <span>ALL GRADES</span>
            </div>
          </div>
          <p>{card.population ? card.population.asOf ? `SNAPSHOT: ${card.population.asOf}` : 'HISTORICAL SNAPSHOT / DATE UNRECORDED' : 'POPULATION NOT RECORDED'}<br />A dash means unknown.</p>
        </section>
        {card.description && <details className="terminal-story">
          <summary>READ COLLECTION NOTES <span aria-hidden="true">+</span>
          </summary>
          <p>{card.description}</p>
        </details>}
        {isOwner && <section className="terminal-private-record">
          <h3>OWNER RECORD / PRIVATE</h3>
          <dl className="terminal-specs">
            <div>
              <dt>COST</dt>
              <dd>{money(ownerRecord?.cost)}</dd>
            </div>
            <div>
              <dt>VALUE</dt>
              <dd>{money(ownerRecord?.value)}</dd>
            </div>
            <div>
              <dt>VALUE DATE</dt>
              <dd>{ownerRecord?.valueAsOf ?? 'UNRECORDED'}</dd>
            </div>
            <div>
              <dt>ACQUIRED</dt>
              <dd>{ownerRecord?.purchaseDate ?? 'UNRECORDED'}</dd>
            </div>
            <div>
              <dt>SOURCE</dt>
              <dd>{ownerRecord?.source ?? 'UNRECORDED'}</dd>
            </div>
          </dl>
          <p>{ownerRecord?.upgrade?.active ? ownerRecord.upgrade.target ?? 'Open to upgrading.' : 'No upgrade pursuit recorded.'}</p>{ownerRecord?.upgrade?.budget !== undefined && <p>Budget: {money(ownerRecord.upgrade.budget)}</p>}{ownerRecord?.upgrade?.notes && <p>{ownerRecord.upgrade.notes}</p>}{ownerRecord?.notes && <p>{ownerRecord.notes}</p>}</section>}
        <div className="terminal-record-links">
          <Link href={`/cards/${card.slug}`}>PERMANENT RECORD</Link>
          <button onClick={() => onCommand('prev')}>PREV RECORD</button>
          <button onClick={() => onCommand('next')}>NEXT RECORD</button>
        </div>
      </section>
    </div>
    <div className="terminal-inspector-footer">
      <span>F: FLIP <span className="terminal-dim">/</span> J K: RECORDS <span className="terminal-dim">/</span> ESC: CLOSE</span>
      <span>MESSICARDS / INSPECTOR</span>
    </div>
    <Lightbox isOpen={zoom} onClose={() => setZoom(false)} images={images} currentIndex={side} onNavigate={onSide} />
  </dialog>;
}
