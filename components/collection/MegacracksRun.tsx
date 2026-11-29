'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { CollectionCard } from '@/lib/collection-types';
import type { MegacracksTarget } from '@/data/megacracks-checklist';
import { Icon } from './Icons';
export function MegacracksRun({ cards, targets }: {
  cards: CollectionCard[];
  targets: MegacracksTarget[];
}) {
  const [scope, setScope] = useState<'base' | 'all'>('base');
  const [status, setStatus] = useState<'all' | 'owned' | 'missing'>('all');
  const [query, setQuery] = useState('');
  const imported = targets.length > 0;
  const known = cards.filter(c => c.series === 'megacracks' && c.checklistGroup !== 'commemorative');
  const entries: MegacracksTarget[] = imported ? targets : known.map(c => ({ id: c.id, season: c.season, title: c.title, cardNumber: c.cardNumber ?? '', kind: c.checklistGroup === 'insert' ? 'insert' : 'base', status: c.condition === 'graded' ? 'owned-graded' : 'owned-raw', cardId: c.id, grade: c.gradeLabel }));
  const scoped = entries.filter(t => scope === 'all' || t.kind === 'base');
  const owned = scoped.filter(t => t.status !== 'missing').length;
  const filtered = scoped.filter(t => (status === 'all' || (status === 'owned' ? t.status !== 'missing' : t.status === 'missing')) && `${t.title} ${t.season} ${t.cardNumber}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => a.season.localeCompare(b.season) || a.cardNumber.localeCompare(b.cardNumber, undefined, { numeric: true }));
  return <>
    <section className="run-intro wrap">
      <div>
        <p className="eyebrow">
          <span className="blue-line" /> THE BARCELONA YEARS</p>
        <h1>One season.<br />
          <em>One more piece.</em>
        </h1>
        <p>A pursuit through Messi’s Barcelona-era Megacracks.<br />The main sets. The base cards. The inserts.</p>
      </div>
      <div className="run-progress">
        <span className="run-monogram">MGK<span>.</span>
        </span>
        <div className="run-progress-copy">
          <strong>{imported ? <>{owned}<span> / {scoped.length}</span>
          </> : known.length}</strong>
          <p>{imported ? 'cards owned' : 'main-set cards documented'}</p>
        </div>{imported && <progress aria-label="Megacracks completion" value={owned} max={scoped.length || 1} />}</div>
    </section>
    <section className="run-section wrap">
      <div className="run-controls">
        <div className="filter-tabs" role="group" aria-label="Checklist scope">
          <button aria-pressed={scope === 'base'} onClick={() => setScope('base')}>Base run</button>
          <button aria-pressed={scope === 'all'} onClick={() => setScope('all')}>Full checklist</button>
        </div>
        <label className="search-box">
          <Icon name="search" width="18" height="18" />
          <span className="sr-only">Search Megacracks</span>
          <input type="search" placeholder="Find a season or card…" value={query} onChange={e => setQuery(e.target.value)} />
        </label>
      </div>
      {!imported && <div className="checklist-notice">
        <span className="notice-symbol">i</span>
        <div>
          <strong>The graded run, so far.</strong>
          <p>Raw holdings and the complete target list are awaiting reconciliation. Unlisted cards have an unknown status; completion and missing-card counts will appear once the full checklist is added.</p>
        </div>
      </div>}
      <div className="run-subheading">
        <p>{filtered.length} {filtered.length === 1 ? 'card' : 'cards'} · {scope === 'base' ? 'Base run' : 'Main-set checklist'}</p>{imported && <label className="select-wrap">
          <span className="sr-only">Ownership</span>
          <select aria-label="Ownership" value={status} onChange={e => setStatus(e.target.value as typeof status)}>
            <option value="all">All cards</option>
            <option value="owned">Owned</option>
            <option value="missing">Missing</option>
          </select>
          <Icon name="chevron" width="13" height="13" />
        </label>}<div className="run-legend">
          <span>
            <Icon name="check" width="14" height="14" /> Owned</span>{imported && <span className="legend-missing">Missing</span>}</div>
      </div>
      <div className="run-timeline">{filtered.map(target => {
        const card = cards.find(c => c.id === target.cardId);
        const missing = target.status === 'missing';
        const content = <>
          <div className="run-year">
            <span>{target.season.split(/[–-]/)[0]}</span>
            <small>{target.season}</small>
          </div>
          <div className={`run-card-image ${missing ? 'run-missing' : ''}`}>{card?.frontImage ? <Image src={card.frontImage} alt={target.title} width={100} height={168} sizes="80px" /> : <span>{missing ? '?' : 'MGK'}</span>}</div>
          <div className="run-card-copy">
            <p className="eyebrow">{target.kind === 'base' ? 'BASE CARD' : 'INSERT'}{target.cardNumber ? ` / #${target.cardNumber}` : ''}</p>
            <h2>{target.title.replace(/^\d{4}[–-]\d{2}\s+/, '')}</h2>
            <p>{target.grade || (target.status === 'owned-raw' ? 'Raw copy' : missing ? 'A place to fill.' : 'Grade unrecorded')}</p>
          </div>
          <span className={`ownership-label ${missing ? 'missing' : ''}`}>{missing ? <>
            <Icon name="plus" width="15" height="15" /> Missing</> : <>
            <Icon name="check" width="15" height="15" /> {target.status === 'owned-raw' ? 'Owned · Raw' : 'Owned'}</>}</span>{card && <Icon name="chevron" width="18" height="18" className="run-open" />}</>;
        return card ? <Link key={target.id} className="run-row" href={`/cards/${card.slug}`}>{content}</Link> : <div key={target.id} className="run-row">{content}</div>;
      })}</div>{filtered.length === 0 && <div className="empty-state">
        <h2>No cards match.</h2>
        <p>Try another season or ownership filter.</p>
        <button className="button secondary" onClick={() => { setQuery(''); setStatus('all'); }}>Reset filters</button>
      </div>}
      <div className="run-closing">
        <h2>The pleasure is in<br />
          <em>finding the next one.</em>
        </h2>
        <p>Main Barcelona-era sets only.<br />Commemorative editions live in the wider collection.</p>
        <Link href="/?filter=megacracks#collection" className="text-link">See every Megacracks in the collection <Icon name="chevron" width="16" height="16" />
        </Link>
      </div>
    </section>
  </>;
}
