import Link from 'next/link';
import { Icon } from './Icons';
export function SiteHeader({ active = 'collection' }: {
  active?: 'collection' | 'megacracks' | 'owner';
}) {
  return <header className="site-header">
    <div className="header-inner">
      <Link href="/" className="wordmark" aria-label="Messi Cards home">
        <span className="mark-ten">10</span>
        <span>messi<span className="wordmark-light">cards</span>
          <span className="wordmark-dot">.</span>
        </span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/#collection" aria-current={active === 'collection' ? 'page' : undefined}>Collection</Link>
        <Link href="/megacracks" aria-current={active === 'megacracks' ? 'page' : undefined}>Megacracks</Link>
      </nav>
      <Link className="owner-link" href="/owner" aria-label="Private owner view" title="Private owner view">
        <Icon name="lock" />
      </Link>
    </div>
  </header>;
}
export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-inner">
      <Link href="/" className="footer-brand">messi<span>cards.</span>
      </Link>
      <p>A personal collection. An ongoing pursuit.</p>
      <Link href="/owner">Owner access <Icon name="lock" width="14" height="14" />
      </Link>
    </div>
  </footer>;
}
