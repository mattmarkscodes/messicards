import type { Metadata, Viewport } from 'next';
import { getCollection } from '@/lib/collection';
import { megacracksChecklist } from '@/data/megacracks-checklist';
import { CollectionTerminal } from '@/components/terminal/CollectionTerminal';
export const viewport: Viewport = {
  themeColor: '#030906',
  colorScheme: 'dark',
};
export const metadata: Metadata = {
  title: 'Messi Cards // Collection Terminal',
  description: 'A personal Lionel Messi card archive. Explore the collection, inspect individual cards, and track the Barcelona-era Megacracks pursuit.',
};
export default async function Home({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const initialQuery = Object.fromEntries(Object.entries(query).filter(([, value]) => typeof value === 'string')) as Record<string, string>;
  return <CollectionTerminal key={JSON.stringify(initialQuery)} cards={getCollection()} targets={megacracksChecklist} initialQuery={initialQuery} />;
}
