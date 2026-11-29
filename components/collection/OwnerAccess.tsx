'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { OwnerRecord } from '@/lib/collection-types';
import { OWNER_ACCESS_PATH } from '@/lib/owner-navigation';
import { TerminalHeader } from '@/components/terminal/TerminalHeader';
import { Icon } from './Icons';
export function OwnerAccess() {
  const [records, setRecords] = useState<Record<string, OwnerRecord> | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [callback, setCallback] = useState<{
    token: string;
    type: 'signup' | 'recovery';
  } | null>(null);
  const load = useCallback(async () => {
    try {
      let response = await fetch('/api/owner/session', { cache: 'no-store' });
      if (response.status === 401) {
        const refresh = await fetch('/api/owner/refresh', { method: 'POST' });
        if (refresh.ok)
          response = await fetch('/api/owner/session', { cache: 'no-store' });
      }
      const data = await response.json();
      if (!response.ok) {
        if (response.status !== 401)
          setError(data.error || 'Unable to load owner access.');
        setRecords(null);
        return;
      }
      setConfigured(data.configured !== false);
      setRecords(data.authenticated ? data.records : null);
    }
    catch {
      setError('Unable to reach owner access. Please try again.');
    }
    finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const invite = hash.get('invite_token');
    const recovery = hash.get('recovery_token');
    if (invite || recovery) {
      setCallback({ token: (invite || recovery)!, type: invite ? 'signup' : 'recovery' });
      window.history.replaceState(null, '', window.location.pathname);
    }
    void load();
    const onShow = () => {
      if (document.visibilityState === 'visible')
        void load();
    };
    document.addEventListener('visibilitychange', onShow);
    return () => document.removeEventListener('visibilitychange', onShow);
  }, [load]);
  async function submit(action: 'login' | 'recover' | 'verify') {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const response = await fetch(`/api/owner/${action}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(action === 'verify' ? { ...callback, password } : { email, password }) });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Unable to complete sign-in.');
        return;
      }
      if (action === 'recover') {
        setNotice(data.message);
        return;
      }
      setPassword('');
      setCallback(null);
      await load();
    }
    catch {
      setError('Unable to reach the sign-in service. Please try again.');
    }
    finally {
      setBusy(false);
    }
  }
  async function logout() {
    setBusy(true);
    try {
      const response = await fetch('/api/owner/logout', { method: 'POST' });
      if (!response.ok)
        throw new Error();
      setRecords(null);
      setPassword('');
    }
    catch {
      setError('Unable to sign out. Please try again.');
    }
    finally {
      setBusy(false);
    }
  }
  return <div className="terminal-app terminal-owner-page">
    <TerminalHeader status={records ? 'OWNER SESSION' : 'PROTECTED ACCESS'} />
    <main id="main-content" className="terminal-owner-main">
      <Link className="terminal-owner-back" href="/">← COLLECTION</Link>
      <div className="terminal-owner-layout">
        <div className="terminal-owner-copy">
          <p className="terminal-path">~{OWNER_ACCESS_PATH}</p>
          <h1>{records ? 'SESSION VERIFIED' : 'OWNER ACCESS'}<span aria-hidden="true">_</span></h1>
          <p>{records ? 'Your private archive is ready.' : 'Purchase details, values, and the next pursuit. Visible only to you.'}</p>
          <p className="terminal-owner-privacy"><Icon name="lock" width="14" height="14" /> ONE OWNER / PRIVATE RECORDS</p>
        </div>
        <section className="terminal-owner-panel" aria-labelledby="owner-access-title">
          <div className="terminal-owner-panel-header"><span>AUTHENTICATION</span><span>{loading ? 'CHECKING' : records ? 'VERIFIED' : 'LOCKED'}</span></div>
          <div className="terminal-owner-panel-body">
            <h2 id="owner-access-title">{loading ? 'CHECKING SESSION' : records ? 'ACCESS GRANTED' : callback ? 'SET YOUR PASSWORD' : 'SIGN IN'}</h2>
            {loading ? <p role="status">Opening owner access…</p> : records ? <>
              <p>Open the collection to inspect your private card records.</p>
              <Link className="terminal-owner-primary" href="/?owner=1">OPEN COLLECTION <span aria-hidden="true">↗</span></Link>
              <button className="terminal-owner-secondary" onClick={logout} disabled={busy}>{busy ? 'SIGNING OUT…' : 'SIGN OUT'}</button>
            </> : !configured ? <div className="terminal-owner-notice" role="status">
              <h3>AWAITING ACTIVATION</h3>
              <p>Your owner account hasn’t been configured yet. Private records remain locked.</p>
              <Link className="terminal-owner-secondary" href="/">BROWSE THE PUBLIC COLLECTION →</Link>
            </div> : <>
              <p>{callback ? 'Choose your password to continue.' : 'Enter your owner credentials to continue.'}</p>
              <form onSubmit={e => { e.preventDefault(); void submit(callback ? 'verify' : 'login'); }}>
                {!callback && <label htmlFor="owner-email">EMAIL<input id="owner-email" name="email" type="email" autoComplete="username" autoCapitalize="none" spellCheck={false} required value={email} onChange={e => setEmail(e.target.value)} /></label>}
                <label htmlFor="owner-password">{callback ? 'NEW PASSWORD' : 'PASSWORD'}<input id="owner-password" name="password" type="password" autoComplete={callback ? 'new-password' : 'current-password'} required minLength={callback ? 12 : undefined} value={password} onChange={e => setPassword(e.target.value)} /></label>
                <button className="terminal-owner-primary" disabled={busy}>{busy ? 'PLEASE WAIT…' : callback ? 'CONTINUE' : 'SIGN IN'}<span aria-hidden="true">↵</span></button>
                {!callback && <button className="terminal-owner-secondary" type="button" disabled={busy || !email} onClick={() => void submit('recover')}>SEND PASSWORD RECOVERY EMAIL</button>}
              </form>
            </>}
            {error && <p className="terminal-owner-error" role="alert">{error}</p>}
            {notice && <p className="terminal-owner-notice" role="status">{notice}</p>}
          </div>
          <p className="terminal-owner-panel-footer"><Icon name="lock" width="12" height="12" /> PRIVATE RECORDS REQUIRE A VERIFIED SESSION</p>
        </section>
      </div>
    </main>
    <footer className="terminal-owner-footer"><span>MESSICARDS.COM / OWNER ACCESS</span><Link href="/">RETURN TO ARCHIVE →</Link></footer>
  </div>;
}
export function PrivateCardDetails({ cardId }: {
  cardId: string;
}) {
  const [record, setRecord] = useState<OwnerRecord | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let live = true;
    async function load() {
      try {
        let response = await fetch('/api/owner/session', { cache: 'no-store' });
        if (response.status === 401) {
          const refresh = await fetch('/api/owner/refresh', { method: 'POST' });
          if (refresh.ok)
            response = await fetch('/api/owner/session', { cache: 'no-store' });
        }
        if (!response.ok) {
          if (live)
            setFailed(response.status !== 401);
          return;
        }
        const data = await response.json();
        if (live) {
          setAuthenticated(Boolean(data.authenticated));
          setRecord(data.records?.[cardId] ?? null);
        }
      }
      catch {
        if (live)
          setFailed(true);
      }
      finally {
        if (live)
          setLoading(false);
      }
    }
    void load();
    return () => { live = false; };
  }, [cardId]);
  const money = (n?: number) => n === undefined ? 'Not recorded' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
  if (loading)
    return <section className="private-card-panel" role="status">Loading private records…</section>;
  if (!authenticated)
    return <section className="private-card-panel">
      <p className="eyebrow">
        <Icon name="lock" width="14" height="14" /> PRIVATE RECORDS</p>
      <p>{failed ? 'Private records are temporarily unavailable.' : 'Your owner session is not active.'}</p>
      <Link className="text-link" href="/">Back to the collection</Link>
    </section>;
  return <section className="private-card-panel">
    <p className="eyebrow">
      <Icon name="lock" width="14" height="14" /> VISIBLE ONLY TO YOU</p>
    <dl className="spec-list">
      <div>
        <dt>Purchase cost</dt>
        <dd>{money(record?.cost)}</dd>
      </div>
      <div>
        <dt>Estimated value</dt>
        <dd>{money(record?.value)}</dd>
      </div>
      <div>
        <dt>Value recorded</dt>
        <dd>{record?.valueAsOf || 'Date not recorded'}</dd>
      </div>
      <div>
        <dt>Acquired</dt>
        <dd>{record?.purchaseDate || 'Not recorded'}</dd>
      </div>
      <div>
        <dt>Source</dt>
        <dd>{record?.source || 'Not recorded'}</dd>
      </div>
    </dl>
    <div className="upgrade-plan">
      <h3>{record?.upgrade?.active ? 'The next pursuit' : 'Upgrade pursuit'}</h3>
      <p>{record?.upgrade?.active ? record.upgrade.target || 'Open to upgrading.' : 'No upgrade target recorded.'}</p>{record?.upgrade?.budget !== undefined && <p>Target budget: {money(record.upgrade.budget)}</p>}{record?.upgrade?.notes && <p>{record.upgrade.notes}</p>}</div>{record?.notes && <p>{record.notes}</p>}</section>;
}
