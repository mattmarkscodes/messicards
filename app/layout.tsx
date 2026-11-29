import type { Metadata } from 'next';
import './globals.css';
import './collection.css';
import './terminal.css';
import siteConfig from '@/config/site';
import { IdentityCallback } from '@/components/collection/IdentityCallback';
export const metadata: Metadata = {
  metadataBase: new URL('https://messicards.com'),
  title: { default: siteConfig.metadata.title, template: '%s · Messi Cards' },
  description: siteConfig.metadata.description,
  keywords: siteConfig.metadata.keywords,
  icons: { icon: '/icon.svg' },
  openGraph: { title: siteConfig.metadata.title, description: siteConfig.metadata.description, images: [siteConfig.metadata.ogImage], siteName: siteConfig.name },
  twitter: { card: 'summary_large_image', title: siteConfig.metadata.title, description: siteConfig.metadata.description, images: [siteConfig.metadata.ogImage] },
};
export default function RootLayout({ children }: {
  children: React.ReactNode;
}) {
  return <html lang="en">
    <body>
      <IdentityCallback />
      <a className="skip-link" href="#main-content">Skip to content</a>{children}</body>
  </html>;
}
