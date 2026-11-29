import Link from 'next/link';

export function TerminalHeader({ status = 'PUBLIC ARCHIVE' }: { status?: string }) {
  return <header className="terminal-header">
    <Link href="/" className="terminal-brand">
      <span className="terminal-brand-symbol" aria-hidden="true"><span className="terminal-brand-glyph">m_</span></span>
      <span>messicards</span>
    </Link>
    <div className="terminal-header-right">
      <span className="terminal-connection"><span />{status}</span>
    </div>
  </header>;
}
