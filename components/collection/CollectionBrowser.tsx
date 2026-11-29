'use client';
import { useEffect, useMemo, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { CollectionCard, OwnerRecord } from '@/lib/collection-types';
import { Icon } from './Icons';
type Filter = 'all' | 'club' | 'international' | 'megacracks';
type Sort = 'narrative' | 'oldest' | 'newest' | 'value' | 'population';
export type BrowserQuery = {
  q?: string;
  filter?: string;
  sort?: string;
  view?: string;
  condition?: string;
};
const money = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
function subscribeToFilters(callback: () => void) {
  window.addEventListener('popstate', callback);
  window.addEventListener('mc:filters', callback);
  return () => { window.removeEventListener('popstate', callback); window.removeEventListener('mc:filters', callback); };
}
export function PopulationLabel({ card }: {
  card: CollectionCard;
}) {
  if (!card.population?.atGrade)
    return null;
  return <span className="pop-label">{card.population.kind === 'autograph' ? 'Auto pop' : 'Pop'} <strong>{card.population.atGrade}</strong>
  </span>;
}
export function CollectionBrowser({ cards, initialQuery = {}, ownerRecords }: {
  cards: CollectionCard[];
  initialQuery?: BrowserQuery;
  ownerRecords?: Record<string, OwnerRecord>;
}) {
  const serverSearch = new URLSearchParams(Object.entries(initialQuery).filter(([, value]) => value !== undefined) as [
    string,
    string
  ][]).toString();
  const search = useSyncExternalStore(subscribeToFilters, () => window.location.search, () => serverSearch ? '?' + serverSearch : '');
  const params = new URLSearchParams(search);
  const current = Object.fromEntries(params.entries());
  const query = current.q ?? '';
  const filter: Filter = ['club', 'international', 'megacracks'].includes(current.filter ?? '') ? current.filter as Filter : 'all';
  const sort: Sort = ['oldest', 'newest', 'value', 'population'].includes(current.sort ?? '') ? current.sort as Sort : 'narrative';
  const view = current.view === 'list' ? 'list' : 'grid';
  const condition = ['raw', 'graded'].includes(current.condition ?? '') ? current.condition! : 'all';
  function updateFilters(patch: BrowserQuery) {
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(patch)) {
      if (!value || value === 'all' || (key === 'sort' && value === 'narrative') || (key === 'view' && value === 'grid'))
        next.delete(key);
      else
        next.set(key, value);
    }
    const suffix = next.toString();
    window.history.replaceState(null, '', window.location.pathname + (suffix ? '?' + suffix : '') + window.location.hash);
    window.dispatchEvent(new Event('mc:filters'));
  }
  const setQuery = (value: string) => updateFilters({ q: value });
  const setFilter = (value: Filter) => updateFilters({ filter: value });
  const setSort = (value: Sort) => updateFilters({ sort: value });
  const setView = (value: string) => updateFilters({ view: value });
  const setCondition = (value: string) => updateFilters({ condition: value });
  useEffect(() => {
    try {
      const prefix = ownerRecords ? 'mc_owner' : 'mc_collection';
      const url = window.location.pathname + window.location.search;
      sessionStorage.setItem(prefix + '_return', url + '#collection');
    }
    catch { }
  }, [search, ownerRecords]);
  useEffect(() => {
    let frame = 0;
    try {
      const prefix = ownerRecords ? 'mc_owner' : 'mc_collection';
      const saved = sessionStorage.getItem(prefix + '_scroll');
      if (saved && sessionStorage.getItem(prefix + '_restore') === '1') {
        sessionStorage.removeItem(prefix + '_restore');
        frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => window.scrollTo(0, Number(saved))); });
      }
    }
    catch { }
    return () => cancelAnimationFrame(frame);
  }, [ownerRecords]);
  const filtered = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return cards.filter(c => (filter === 'all' || (filter === 'megacracks' ? c.series === 'megacracks' : c.team === filter)) && (condition === 'all' || c.condition === condition) && words.every(w => `${c.title} ${c.season} ${c.club} ${c.series === 'megacracks' ? 'mgk' : ''} ${c.era} ${c.gradeLabel} ${c.population?.atGrade !== undefined ? 'pop ' + c.population.atGrade : ''} ${c.tags.join(' ')}`.toLowerCase().includes(w))).sort((a, b) => {
      if (sort === 'oldest')
        return a.year - b.year || a.narrativeOrder - b.narrativeOrder;
      if (sort === 'newest')
        return b.year - a.year || a.narrativeOrder - b.narrativeOrder;
      if (sort === 'value')
        return a.valueOrder - b.valueOrder;
      if (sort === 'population')
        return (a.population?.atGrade ?? Infinity) - (b.population?.atGrade ?? Infinity) || a.narrativeOrder - b.narrativeOrder;
      return a.narrativeOrder - b.narrativeOrder;
    });
  }, [cards, filter, query, sort, condition]);
  const isFiltered = query || filter !== 'all' || condition !== 'all';
  function clear() { updateFilters({ q: '', filter: 'all', condition: 'all' }); }
  return <section id="collection" className="collection-section wrap" aria-labelledby="collection-heading">
    <div className="collection-heading">
      <div>
        <p className="eyebrow">THE COLLECTION</p>
        <h2 id="collection-heading">Every card has a reason<span className="blue-dot">.</span>
        </h2>
      </div>
      <Link className="text-link" href="/megacracks">Explore the Megacracks run <Icon name="chevron" width="16" height="16" />
      </Link>
    </div>
    <div className="collection-controls">
      <div className="controls-top">
        <div className="filter-tabs" role="group" aria-label="Filter collection">{([['all', 'All cards'], ['club', 'Club'], ['international', 'Argentina'], ['megacracks', 'MGK']] as const).map(([value, label]) => <button key={value} onClick={() => setFilter(value)} aria-pressed={filter === value}>{label}{filter === value && <span className="filter-count">{cards.filter(c => value === 'all' || (value === 'megacracks' ? c.series === 'megacracks' : c.team === value)).length}</span>}</button>)}</div>
        <label className="search-box">
          <Icon name="search" width="18" height="18" />
          <span className="sr-only">Search collection</span>
          <input type="search" placeholder="Find a card, year, or set…" value={query} onChange={e => setQuery(e.target.value)} />
        </label>
      </div>
      <div className="controls-bottom">
        <p className="result-count" role="status">{filtered.length} {filtered.length === 1 ? 'card' : 'cards'}{isFiltered ? ' found' : ' in the collection'}{isFiltered && <button className="clear-filters" onClick={clear}>Clear</button>}</p>
        <div className="sort-controls">
          <label className="select-wrap">
            <span className="sr-only">Condition</span>
            <select aria-label="Condition" value={condition} onChange={e => setCondition(e.target.value)}>
              <option value="all">All conditions</option>
              <option value="graded">Graded</option>
              <option value="raw">Raw</option>
            </select>
            <Icon name="chevron" width="13" height="13" />
          </label>
          <label className="select-wrap sort-select">
            <span className="sr-only">Sort cards</span>
            <select aria-label="Sort cards" value={sort} onChange={e => setSort(e.target.value as Sort)}>
              <option value="narrative">Narrative order</option>
              <option value="oldest">Year: oldest first</option>
              <option value="newest">Year: newest first</option>
              <option value="value">Value: highest first</option>
              <option value="population">Population: lowest first</option>
            </select>
            <Icon name="chevron" width="13" height="13" />
          </label>
          <div className="view-toggle" role="group" aria-label="Collection layout">
            <button aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>
              <Icon name="grid" width="17" height="17" />
            </button>
            <button aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')}>
              <Icon name="list" width="18" height="18" />
            </button>
          </div>
        </div>
      </div>
    </div>
    {sort === 'population' && <p className="context-note">Recorded population at the displayed grade; autograph populations are labeled separately. Counts are historical snapshots, not live totals.</p>}
    {filtered.length === 0 ? <div className="empty-state">
      <Icon name="search" width="32" height="32" />
      <h3>No cards found.</h3>
      <p>{condition === 'raw' ? 'Raw holdings have not been added yet. A blank result does not mean a card is missing from the collection.' : 'Try another year, set, or card number.'}</p>
      <button className="button secondary" onClick={clear}>Reset filters</button>
    </div> : <div className={view === 'grid' ? 'card-grid' : 'card-list'}>{filtered.map(card => <Link key={card.id} className={`collection-card ${card.grail ? 'is-grail' : ''}`} href={`/cards/${card.slug}${ownerRecords ? '?owner=1' : ''}`} onClick={() => {
      try {
        sessionStorage.setItem((ownerRecords ? 'mc_owner' : 'mc_collection') + '_scroll', String(window.scrollY));
      }
      catch { }
    }} aria-label={`${card.title}, ${card.gradeLabel}${card.grail ? ', collection grail' : ''}`}>
      <div className={`card-image-stage team-${card.club}`}>{card.grail && <span className="grail-flag">Grail</span>}{card.frontImage ? <Image src={card.frontImage} alt={card.title} width={280} height={470} sizes={view === 'grid' ? '(max-width: 600px) 44vw, (max-width: 1000px) 28vw, 240px' : '80px'} /> : <span className="no-image">Image to come</span>}<span className="inspect-affordance">
        <Icon name="plus" width="18" height="18" />
      </span>
      </div>
      <div className="card-caption">
        <div className="card-caption-top">
          <span className="card-season">{card.season}</span>
          <span className={`team-label ${card.club}`}>{card.club === 'argentina' ? 'Argentina' : card.club === 'barcelona' ? 'Barcelona' : card.club === 'psg' ? 'PSG' : 'Inter Miami'}</span>
        </div>
        <h3>{card.shortTitle}</h3>
        <div className="card-facts">
          <span className="grade-label">{card.gradeLabel.replace(/\s*\(.*\)/, '')}</span>
          <PopulationLabel card={card} />
        </div>{view === 'list' && <p className="list-purpose">{card.purpose}</p>}{ownerRecords && <div className="owner-card-facts">
          <Icon name="lock" width="12" height="12" />{ownerRecords[card.id]?.value !== undefined ? <span>{money(ownerRecords[card.id].value!)} value</span> : <span>Value unrecorded</span>}{ownerRecords[card.id]?.upgrade?.active && <span className="upgrade-label">Upgrade pursuit</span>}</div>}</div>
    </Link>)}</div>}
    <div className="collection-end">
      <span className="end-rule" />
      <span>Collected with purpose.</span>
      <span className="end-rule" />
    </div>
  </section>;
}
