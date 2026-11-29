import type { Metadata, Viewport } from 'next';
import { OwnerAccess } from '@/components/collection/OwnerAccess';
export const viewport: Viewport = { themeColor: '#030906', colorScheme: 'dark' };
export const metadata: Metadata = { title: 'Owner access', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';
export default function OwnerPage() {
  return <OwnerAccess />;
}
