'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import type { CollectionCard, OwnerRecord } from '@/lib/collection-types';
import type { MegacracksTarget } from '@/data/megacracks-checklist';
import { cardMatches, executeTerminalCommand, getTerminalCards, terminalStateFromQuery, terminalCommands, type TerminalState } from '@/lib/terminal-commands';
import { MatrixRain } from './MatrixRain';
import { TerminalTitle } from './TerminalTitle';
import { TerminalHeader } from './TerminalHeader';
import { cardPreviewPath } from '@/lib/card-images';
import { OWNER_ACCESS_PATH } from '@/lib/owner-navigation';
import { TerminalInspector } from './TerminalInspector';
type Entry = {
  command: string;
  message: string;
  warning?: boolean;
};
const help = [
  ['collection', 'List the complete collection.'],
  ['megacracks', 'Explore the main-set Barcelona run.'],
  ['find mgk 2011', 'Search by year, set, number, or grade. Plain text works too.'],
  ['filter argentina', 'Narrow the index: club, argentina, mgk, raw, graded, color-match, signed, numbered.'],
  ['open 71bis', 'Inspect a card by name, or use its result number: open 3.'],
  ['view --list', 'Switch between a visual contact sheet and a compact file index.'],
  ['view --focus', 'Show card images without record details.'],
  ['rain --off', 'Disable the digital rain.'],
  ['clear', 'Clear the command log while keeping the collection state.'],
  ['minimize', 'Shrink the command bar. Press / or click the compact prompt to restore it.'],
  ['sort --narrative', 'Follow the collection narrative.'],
  ['sort --oldest', 'Order by year, oldest first.'],
  ['sort --newest', 'Order by year, newest first.'],
  ['sort --value', 'Order by relative value.'],
  ['sort --pop', 'Order by total population across graders, lowest first.'],
];
const teamName = (card: CollectionCard) => card.club === 'argentina' ? 'ARG' : card.club === 'barcelona' ? 'FCB' : card.club === 'psg' ? 'PSG' : 'MIA';
export function CollectionTerminal({ cards, targets, initialQuery = {} }: {
  cards: CollectionCard[];
  targets: MegacracksTarget[];
  initialQuery?: Record<string, string>;
}) {
  const router = useRouter();
  const [state, setState] = useState<TerminalState>(() => terminalStateFromQuery(initialQuery, cards));
  const [command, setCommand] = useState('');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [dockMinimized, setDockMinimized] = useState(true);
  const [rain, setRain] = useState(true);
  const [cursor, setCursor] = useState('');
  const [keyboardSelection, setKeyboardSelection] = useState(false);
  const [side, setSide] = useState(0);
  const [ownerRecords, setOwnerRecords] = useState<Record<string, OwnerRecord> | null>(null);
  const [ownerStatus, setOwnerStatus] = useState<'public' | 'checking' | 'owner' | 'unconfigured'>('public');
  const input = useRef<HTMLInputElement>(null);
  const compactPrompt = useRef<HTMLButtonElement>(null);
  const minimizeDock = useCallback(() => {
    setDockMinimized(true);
    requestAnimationFrame(() => compactPrompt.current?.focus({ preventScroll: true }));
  }, []);
  const restoreDock = useCallback(() => {
    setDockMinimized(false);
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
  }, []);
  const historyPosition = useRef(0);
  const recordButtons = useRef(new Map<string, HTMLButtonElement>());
  const index = useRef<HTMLDivElement>(null);
  const visible = useMemo(() => getTerminalCards(cards, state), [cards, state]);
  const selected = cards.find(card => card.id === state.selectedId);
  const grails = cards.filter(card => card.grail);
  const activeId = visible.some(card => card.id === cursor) ? cursor : visible[0]?.id;
  const isDefault = state.view === 'collection' && state.filter === 'all' && state.condition === 'all' && !state.query;
  const archivePath = state.view === 'grails' ? '/collection/grails' : state.view === 'megacracks' ? '/collection/megacracks' : state.view === 'help' ? '/commands' : `/collection${state.filter === 'all' ? '' : '/' + state.filter}`;
  const append = useCallback((entry: Entry) => setEntries(previous => [...previous.slice(-11), entry]), []);
  const checkOwner = useCallback(async () => {
    setOwnerStatus('checking');
    try {
      let response = await fetch('/api/owner/session', { cache: 'no-store' });
      if (response.status === 401) {
        const refresh = await fetch('/api/owner/refresh', { method: 'POST' });
        if (refresh.ok)
          response = await fetch('/api/owner/session', { cache: 'no-store' });
      }
      const data = await response.json();
      if (response.ok && data.authenticated) {
        setOwnerRecords(data.records);
        setOwnerStatus('owner');
        append({ command: 'owner', message: 'Owner session verified. Private records are now available in the inspector.' });
      }
      else {
        setOwnerRecords(null);
        setOwnerStatus(data.configured === false ? 'unconfigured' : 'public');
        append({ command: 'owner', message: data.configured === false ? 'Owner access awaits Netlify activation. Private records remain locked.' : 'Owner sign-in required. Open the protected owner page to continue.', warning: true });
      }
    }
    catch {
      setOwnerRecords(null);
      setOwnerStatus('public');
      append({ command: 'owner', message: 'Unable to verify owner access. Private records remain locked.', warning: true });
    }
  }, [append]);
  const logout = useCallback(async () => {
    try {
      const response = await fetch('/api/owner/logout', { method: 'POST' });
      if (!response.ok)
        throw new Error();
      setOwnerRecords(null);
      setOwnerStatus('public');
      append({ command: 'logout', message: 'Owner session closed. Public archive active.' });
    }
    catch {
      append({ command: 'logout', message: 'Sign-out failed. Open the owner page to try again.', warning: true });
    }
  }, [append]);
  const run = useCallback((value: string) => {
    if (!value.trim())
      return;
    const result = executeTerminalCommand(value, state, cards);
    if (result.effect === 'owner-login') {
      setCommand('');
      router.push(OWNER_ACCESS_PATH);
      return;
    }
    if (result.state.selectedId !== state.selectedId)
      setSide(0);
    setState(result.state);
    if (!result.state.selectedId && (result.state.view !== state.view || result.state.query !== state.query || result.state.filter !== state.filter || result.state.condition !== state.condition || result.state.sort !== state.sort || result.state.layout !== state.layout)) {
      requestAnimationFrame(() => document.getElementById('collection')?.scrollIntoView({ block: 'start' }));
    }
    setCommand('');
    setHistory(previous => [...previous.slice(-39), value]);
    historyPosition.current = 0;
    if (result.effect === 'clear')
      setEntries([]);
    else
      append({ command: value, message: result.message, warning: result.tone === 'warning' });
    if (result.effect === 'rain-on')
      setRain(true);
    if (result.effect === 'rain-off')
      setRain(false);
    if (result.effect === 'minimize')
      minimizeDock();
    if (result.effect === 'flip') {
      const count = (selected?.frontImage ? 1 : 0) + (selected?.backImage ? 1 : 0) + (selected?.extraImages.length ?? 0);
      setSide(previous => (previous + 1) % Math.max(count, 1));
    }
    if (result.effect === 'logout')
      void logout();
  }, [state, cards, selected, append, logout, router, minimizeDock]);
  useEffect(() => {
    function keys(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (state.selectedId || target.closest('dialog, [contenteditable]:not([contenteditable="false"])') || target.matches('input,textarea,select') || event.metaKey || event.ctrlKey || event.altKey)
        return;
      if (event.key === '/') {
        event.preventDefault();
        restoreDock();
        return;
      }
      if (event.key === 'Escape') {
        minimizeDock();
        return;
      }
      if (state.view === 'help' || visible.length === 0)
        return;
      const current = Math.max(visible.findIndex(card => card.id === activeId), 0);
      const columns = state.layout === 'list' ? 1 : index.current ? getComputedStyle(index.current).gridTemplateColumns.split(' ').length : 1;
      const delta = event.key === 'j' || event.key === 'ArrowRight' ? 1 : event.key === 'k' || event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowDown' ? columns : event.key === 'ArrowUp' ? -columns : 0;
      if (delta) {
        event.preventDefault();
        const card = visible[Math.max(0, Math.min(current + delta, visible.length - 1))];
        setKeyboardSelection(true);
        setCursor(card.id);
        const button = recordButtons.current.get(card.id);
        button?.focus({ preventScroll: true });
        button?.scrollIntoView({ block: 'nearest' });
      }
      if (event.key === 'Enter' && !target.closest('button,a')) {
        event.preventDefault();
        run(`open ${current + 1}`);
      }
    }
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  }, [state.view, state.layout, state.selectedId, visible, activeId, run, minimizeDock, restoreDock]);
  useEffect(() => {
    if (initialQuery.owner === '1') void checkOwner();
  }, [initialQuery.owner, checkOwner]);
  useEffect(() => {
    if (!ownerRecords)
      return;
    const check = () => {
      if (document.visibilityState === 'visible')
        void checkOwner();
    };
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, [ownerRecords, checkOwner]);
  function open(card: CollectionCard) {
    setSide(0);
    setState(previous => ({ ...previous, selectedId: card.id }));
    append({ command: `open ${card.id}`, message: card.title });
  }
  const last = entries.at(-1);
  const checklist = targets.length ? targets : cards.filter(card => card.series === 'megacracks' && card.checklistGroup !== 'commemorative').map(card => ({ id: card.id, season: card.season, title: card.title, cardNumber: card.cardNumber ?? '', kind: card.checklistGroup === 'insert' ? 'insert' as const : 'base' as const, status: card.condition === 'raw' ? 'owned-raw' as const : 'owned-graded' as const, cardId: card.id, grade: card.gradeLabel }));
  const runTargets = checklist.filter(target => {
    if (state.checklist === 'base' && target.kind !== 'base')
      return false;
    const card = cards.find(item => item.id === target.cardId);
    if (card)
      return cardMatches(card, state.query);
    return state.query.toLowerCase().trim().split(/\s+/).every(word => `${target.title} ${target.season} ${target.cardNumber}`.toLowerCase().includes(word));
  }).sort((a, b) => a.season.localeCompare(b.season));
  return <div className={`terminal-app${rain ? '' : ' effects-off'}${entries.length > 0 || !isDefault ? ' terminal-focused' : ''}`} onPointerMove={() => { if (keyboardSelection) setKeyboardSelection(false); }} onPointerDown={() => { if (keyboardSelection) setKeyboardSelection(false); }}>
    <TerminalHeader status={ownerStatus === 'owner' ? 'OWNER SESSION' : 'PUBLIC'} />
    <main id="main-content" className="terminal-main">
      <section className="terminal-masthead" aria-labelledby="terminal-title">
        <MatrixRain enabled={rain} />
        <div className="terminal-title-block">
          <TerminalTitle enabled={rain} />
          <p className="terminal-title-sub">COLLECTION TERMINAL</p>
        </div>
        <div className="terminal-boot">
          <p>
            <span>collection</span>
            <strong>mounted</strong>
          </p>
          <p>
            <span>records</span>
            <strong>{String(cards.length).padStart(3, '0')}</strong>
          </p>
          <p>
            <span>span</span>
            <strong>{Math.min(...cards.map(card => card.year))}—{Math.max(...cards.map(card => card.year))}</strong>
          </p>
          <p>
            <span>financials</span>
            <strong className={ownerRecords ? '' : 'terminal-muted'}>{ownerRecords ? 'owner only' : 'locked'}</strong>
          </p>
        </div>
      </section>
      <nav className="terminal-directories" aria-label="Archive directories">{[
        ['collection', 'COLLECTION', cards.length, state.view === 'collection' && state.filter === 'all'],
        ['filter club', 'CLUB', cards.filter(card => card.team === 'club').length, state.view === 'collection' && state.filter === 'club'],
        ['filter argentina', 'ARGENTINA', cards.filter(card => card.team === 'international').length, state.view === 'collection' && state.filter === 'argentina'],
        ['megacracks', 'MEGACRACKS', cards.filter(card => card.series === 'megacracks' && card.checklistGroup !== 'commemorative').length, state.view === 'megacracks'],
        ['grails', 'GRAILS', grails.length, state.view === 'grails'],
      ].map(([value, label, count, active]) => <button key={String(value)} aria-label={`${label} directory, ${count} records`} aria-pressed={Boolean(active)} onClick={() => run(String(value))}>
        <span className="terminal-dir-label">{label}</span>
        <span className="terminal-dir-short" aria-hidden="true">{label === 'MEGACRACKS' ? 'MGK' : label === 'COLLECTION' ? 'ALL' : label === 'ARGENTINA' ? 'ARG' : label}</span>
        <span>{String(count).padStart(2, '0')}</span>
      </button>)}</nav>
      {isDefault && <section className="terminal-pinned" aria-labelledby="terminal-pinned-title">
        <div className="terminal-pinned-label">
          <h2 id="terminal-pinned-title">PINNED<br />RECORDS<span aria-hidden="true">{'//'}</span>
          </h2>
          <p>The two<br />cornerstones.</p>
        </div>{grails.map(card => <button className="terminal-pinned-card" key={card.id} onClick={() => open(card)} aria-label={`Inspect grail: ${card.title}`}>
          <span className="terminal-pinned-scan">{card.frontImage && <Image unoptimized src={cardPreviewPath(card.frontImage)} alt={card.title} width={240} height={405} priority  />}</span>
          <span className="terminal-pinned-text">
            <span className="terminal-kicker">{card.grail === 'rookie' ? 'ORIGIN / 2004' : 'CORONATION / 2024'}</span>
            <strong>{card.grail === 'rookie' ? '71 BIS' : '1 / 1'}</strong>
            <span>{card.grail === 'rookie' ? 'THE TRUE ROOKIE' : 'PITCH KINGS BLACK'}</span>
            <span className="terminal-pinned-grade">{card.gradeLabel.replace(/\s*\(.*\)/, '')}</span>
          </span>
        </button>)}</section>}

      <section id="collection" className="terminal-workspace" aria-labelledby="terminal-index-title">
        <aside className="terminal-sidebar">
          <div className="terminal-sidebar-section">
            <h2>DIRECTORIES</h2>{[
              ['collection', '/collection'], ['grails', '/grails'], ['megacracks', '/megacracks'], ['help', '/commands'],
            ].map(([value, label]) => <button key={value} onClick={() => run(value)} data-active={value === state.view}> {label}</button>)}</div>
          <div className="terminal-sidebar-section">
            <h2>QUICK FILTERS</h2>{[['filter mgk', 'All Megacracks'], ['filter color-match', 'Color matches'], ['filter numbered', 'Numbered'], ['filter signed', 'Signed'], ['filter raw', 'Raw copies']].map(([value, label]) => <button key={value} onClick={() => run(value)}>{label}</button>)}</div>
          {ownerRecords && <div className="terminal-sidebar-section terminal-sidebar-session">
            <h2>SESSION</h2>
            <p>OWNER / VERIFIED</p>
            <button onClick={() => run('logout')}>logout</button>
          </div>}
          <div className="terminal-sidebar-bottom">
            <span>10</span>
            <p>ONE PLAYER.<br />EVERY REASON.</p>
          </div>
        </aside>
        <div className="terminal-index">
          <div className="terminal-index-heading">
            <div>
              <p className="terminal-path">~{archivePath}</p>
              <h2 id="terminal-index-title">{state.view === 'help' ? 'COMMAND REFERENCE' : state.view === 'megacracks' ? 'THE BARCELONA RUN' : state.view === 'grails' ? 'PINNED RECORDS' : 'COLLECTION INDEX'}</h2>
            </div>
            <div className="terminal-index-tools">{state.view !== 'help' && state.view !== 'megacracks' && <>
              <div className="terminal-layout-controls" role="group" aria-label="Index layout">
                <button onClick={() => run('view --cards')} aria-pressed={state.layout === 'cards'}>CARDS</button>
                <button onClick={() => run('view --list')} aria-pressed={state.layout === 'list'}>LIST</button>
                <button onClick={() => run('view --focus')} aria-pressed={state.layout === 'focus'}>FOCUS</button>
              </div>
            </>}</div>
          </div>
          {state.query && <div className="terminal-query">
            <span>QUERY: <strong>{state.query}</strong>
            </span>
            <button onClick={() => { setState(previous => ({ ...previous, query: '' })); append({ command: 'find', message: 'Search cleared. Current directory preserved.' }); }}>CLEAR QUERY ×</button>
          </div>}
          {state.view === 'help' ? <div className="terminal-manual">
            <p className="terminal-manual-intro">A collection you can navigate. Find also accepts a plain year, set, or card name.</p>{help.map(([example, description]) => <button key={example} onClick={() => run(example)}>
              <code>{example}</code>
              <span>{description}</span>
            </button>)}<div className="terminal-manual-keys">
              <p>
                <kbd>/</kbd> restore and focus command</p>
              <p>
                <kbd>Esc</kbd> minimize command bar</p>
              <p>
                <kbd>↑ ↓ ← →</kbd> move selection</p>
              <p>
                <kbd>Enter</kbd> inspect record</p>
              <p>
                <kbd>↑ ↓</kbd> command history while typing</p>
              <p>
                <kbd>Tab</kbd> complete a command</p>
              <p>
                <kbd>Esc</kbd> close inspector</p>
            </div>
          </div> : state.view === 'megacracks' ? <div className="terminal-run">
            <div className="terminal-run-controls">
              <div role="group" aria-label="Megacracks checklist scope">
                <button aria-pressed={state.checklist === 'base'} onClick={() => run('megacracks')}>BASE RUN</button>
                <button aria-pressed={state.checklist === 'all'} onClick={() => run('megacracks full')}>FULL CHECKLIST</button>
              </div>
              <span>{targets.length ? `${runTargets.filter(target => target.status !== 'missing').length} / ${runTargets.length} OWNED` : `${runTargets.length} INDEXED / TARGET UNKNOWN`}</span>
            </div>{!targets.length && <p className="terminal-run-notice">
              <span>RECONCILIATION PENDING</span>Graded holdings are indexed below. Raw holdings and the exact target checklist still need to be added. Unlisted cards have unknown ownership.</p>}<div className="terminal-run-table">{runTargets.map(target => {
                const card = cards.find(item => item.id === target.cardId);
                const row = <>
                  <span className="terminal-run-season">{target.season}</span>
                  <span className="terminal-run-thumb">{card?.frontImage && <Image unoptimized src={cardPreviewPath(card.frontImage)} alt={target.title} width={45} height={76} loading="eager"  />}</span>
                  <span className="terminal-run-title">
                    <strong>{target.title.replace(/^\d{4}[–-]\d{2}\s+/, '')}</strong>
                    <span>#{target.cardNumber} / {target.kind.toUpperCase()}</span>
                  </span>
                  <span className="terminal-run-grade">{target.grade?.replace(/\s*\(.*\)/, '') ?? (target.status === 'owned-raw' ? 'RAW' : '—')}</span>
                  <span className={`terminal-run-status ${target.status === 'missing' ? 'is-missing' : ''}`}>{target.status === 'missing' ? 'MISSING' : target.status === 'owned-raw' ? 'OWNED / RAW' : 'OWNED'}</span>
                </>;
                return card ? <button key={target.id} className="terminal-run-row" onClick={() => open(card)}>{row}</button> : <div key={target.id} className="terminal-run-row">{row}</div>;
              })}</div>
            <p className="terminal-run-footnote">SCOPE: MAIN BARCELONA SETS / BASE + INSERTS / NO COMMEMORATIVE SETS</p>
          </div> : <>
            <div className="terminal-result-bar">
              <p role="status">
                <span className="terminal-live-square" />{String(visible.length).padStart(3, '0')} RECORDS{state.condition !== 'all' ? ` / ${state.condition.toUpperCase()}` : ''}{state.filter !== 'all' ? ` / ${state.filter.toUpperCase()}` : ''}</p>
              <span>{state.layout === 'list' ? 'FILE INDEX' : state.layout === 'focus' ? 'FOCUS VIEW' : 'VISUAL INDEX'}</span>
            </div>{state.sort === 'population' && state.layout !== 'focus' && <p className="terminal-index-note">SORTED BY TOTAL POPULATION ACROSS GRADERS / LOWEST FIRST / UNKNOWN TOTALS LAST.</p>}{visible.length ? <div ref={index} className={`terminal-records is-${state.layout}`}>{visible.map((card, number) => <button key={card.id} ref={element => {
              if (element)
                recordButtons.current.set(card.id, element);
              else
                recordButtons.current.delete(card.id);
            }} className="terminal-record" data-cursor={keyboardSelection && card.id === activeId} onFocus={() => setCursor(card.id)} onClick={() => open(card)} aria-label={`Inspect ${card.title}, ${card.gradeLabel}`}>
              {state.layout !== 'focus' && <div className="terminal-record-number">
                <span>{String(number + 1).padStart(3, '0')}</span>
                <span>{card.grail ? 'PINNED' : teamName(card)}</span>
              </div>}
              <div className="terminal-card-scan">{card.frontImage ? <Image unoptimized src={cardPreviewPath(card.frontImage)} alt={card.title} width={240} height={405} loading="eager"  /> : <span>NO SCAN</span>}<span className="terminal-scan-corner corner-tl" />
                <span className="terminal-scan-corner corner-br" />
              </div>
              {state.layout !== 'focus' && <div className="terminal-record-caption">
                <span className="terminal-record-season">{card.season}</span>
                <h3>{card.shortTitle}</h3>
                <div className="terminal-card-metrics">
                  <span>{card.gradeLabel.replace(/\s*\(.*\)/, '')}</span>
                  <span>{card.population?.atGrade !== undefined ? `${card.population.kind === 'autograph' ? 'AUTO' : 'POP'} ${card.population.atGrade}` : card.serial ?? 'POP —'}</span>
                </div>{ownerRecords && <span className="terminal-private-marker">OWNER RECORD AVAILABLE</span>}</div>}
            </button>)}</div> : <div className="terminal-empty">
              <span>∅</span>
              <h3>NO MATCHING RECORDS</h3>
              <p>{state.condition === 'raw' ? 'Raw holdings have not been indexed yet. Unlisted does not mean unowned.' : 'Try a different year, set, or card number.'}</p>
              <button onClick={() => run('collection')}>RESET INDEX</button>
            </div>}<div className="terminal-index-end">
              <span>END OF CURRENT INDEX</span>
              <span>{String(visible.length).padStart(3, '0')} / {String(cards.length).padStart(3, '0')}</span>
            </div>
          </>}
        </div>
      </section>
      <footer className="terminal-page-footer">
        <span>MESSICARDS.COM / PERSONAL ARCHIVE</span>
        <button onClick={() => run('help')}>COMMAND REFERENCE</button>
        <span>COLLECTED WITH PURPOSE.</span>
      </footer>
    </main>
    <section className={dockMinimized ? 'terminal-command-launcher' : 'terminal-command-dock'} aria-label="Collection command terminal">
      {dockMinimized && <button ref={compactPrompt} className="terminal-command-restore" onClick={restoreDock} aria-label="Restore command bar (/)" aria-expanded={false} aria-controls="terminal-command-panel" title="Restore command bar (/)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M13 18h6" /></svg></button>}
      <div id="terminal-command-panel" className="terminal-command-inner" hidden={dockMinimized}>{historyOpen && <div className="terminal-transcript" role="log" aria-label="Command log">{entries.length ? entries.map((entry, number) => <div key={number}>
        <p>
          <span>mc~$</span> {entry.command}</p>
        <p className={entry.warning ? 'terminal-warning' : ''}>{entry.message}</p>
      </div>) : <p>Command log empty. Your collection state is preserved.</p>}</div>}<div className="terminal-last-response" aria-live="polite" hidden={!last && !historyOpen}>
          <span className={last?.warning ? 'terminal-warning' : ''}>{last?.message ?? ''}</span>
          <button onClick={() => setHistoryOpen(previous => !previous)} aria-expanded={historyOpen}>LOG {historyOpen ? '−' : '+'}</button>
        </div>
        <form className="terminal-command-form" onSubmit={event => { event.preventDefault(); run(command); }}>
          <label htmlFor="collection-command" className="terminal-prompt">mc~$</label>
          <input id="collection-command" ref={input} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="search" value={command} onChange={event => { setCommand(event.target.value); historyPosition.current = 0; }} placeholder="type sort --pop, view --list, or find..." aria-label="Collection command" onKeyDown={event => {
            if (event.key === 'ArrowUp' && history.length) {
              event.preventDefault();
              historyPosition.current = Math.min(historyPosition.current + 1, history.length);
              setCommand(history[history.length - historyPosition.current]);
            }
            if (event.key === 'ArrowDown' && historyPosition.current > 0) {
              event.preventDefault();
              historyPosition.current -= 1;
              setCommand(historyPosition.current ? history[history.length - historyPosition.current] : '');
            }
            if (event.key === 'Tab' && command) {
              const options = command.toLowerCase().startsWith('sort ') ? ['sort --pop', 'sort --narrative', 'sort --oldest', 'sort --newest', 'sort --value'] : terminalCommands;
              const match = options.find(item => item.startsWith(command.toLowerCase()));
              if (match) {
                event.preventDefault();
                setCommand(match + ' ');
              }
            }
            if (event.key === 'Escape') {
              event.preventDefault();
              event.stopPropagation();
              minimizeDock();
            }
          }} />
          <button type="button" className="terminal-command-minimize" onClick={minimizeDock} aria-label="Minimize command bar (Escape)" aria-expanded={true} aria-controls="terminal-command-panel" title="Minimize command bar (Escape)">−</button>
        </form>

      </div>
    </section>
    {selected && <TerminalInspector key={selected.id} card={selected} side={side} onSide={setSide} onClose={() => run('back')} onCommand={run} ownerRecord={ownerRecords?.[selected.id]} isOwner={Boolean(ownerRecords)} />}
  </div>;
}
