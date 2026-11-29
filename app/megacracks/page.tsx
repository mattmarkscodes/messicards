import type { Metadata } from 'next';
import { getCollection } from '@/lib/collection';
import { megacracksChecklist } from '@/data/megacracks-checklist';
import { SiteHeader, SiteFooter } from '@/components/collection/SiteHeader';
import { MegacracksRun } from '@/components/collection/MegacracksRun';
export const metadata: Metadata = { title: 'The Megacracks run', description: 'A season-by-season pursuit through Lionel Messi’s Barcelona-era Megacracks main sets.' };
export default function MegacracksPage() {
  return <>
    <SiteHeader active="megacracks" />
    <main id="main-content">
      <MegacracksRun cards={getCollection()} targets={megacracksChecklist} />
    </main>
    <SiteFooter />
  </>;
}
