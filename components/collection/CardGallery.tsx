'use client';
import { useState } from 'react';
import Image from 'next/image';
import type { CollectionCard } from '@/lib/collection-types';
import { Lightbox } from '@/components/ui/Lightbox';
import { Icon } from './Icons';
export function CardGallery({ card }: {
  card: CollectionCard;
}) {
  const images = [...(card.frontImage ? [{ src: card.frontImage, alt: `${card.title} — front` }] : []), ...(card.backImage ? [{ src: card.backImage, alt: `${card.title} — back` }] : []), ...card.extraImages];
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  return <div className="detail-gallery">
    <div className={`detail-image-stage team-${card.club}`}>
      <span className="gallery-label">{card.grail ? 'COLLECTION GRAIL' : card.club === 'argentina' ? 'ARGENTINA' : 'CLUB COLLECTION'}</span>{images[index] ? <button className="detail-image-button" onClick={() => setOpen(true)} aria-label={`Enlarge ${index === 0 ? 'front' : 'back'} of ${card.title}`}>
        <Image src={images[index].src} alt={images[index].alt} width={460} height={774} priority sizes="(max-width: 700px) 75vw, 400px" />
        <span className="zoom-hint">
          <Icon name="expand" width="16" height="16" /> Inspect the details</span>
      </button> : <p>Image to come</p>}</div>
    <div className="image-switcher" role="group" aria-label="Card images">{images.map((image, i) => <button key={image.src} onClick={() => setIndex(i)} aria-pressed={index === i}>{i === 0 ? 'Front' : i === 1 ? 'Back' : `Copy ${Math.floor(i / 2) + 1} · ${i % 2 ? 'Back' : 'Front'}`}</button>)}</div>
    <Lightbox isOpen={open} onClose={() => setOpen(false)} images={images} currentIndex={index} onNavigate={setIndex} />
  </div>;
}
