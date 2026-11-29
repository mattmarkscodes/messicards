import { notFound, permanentRedirect } from 'next/navigation';
import { getCollection } from '@/lib/collection';

// Preserve existing card links without retaining a second collection interface.
export default async function CardPage({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ owner?: string }>;
}) {
  const { slug } = await params;
  const card = getCollection().find(card => card.slug === slug);
  if (!card)
    notFound();

  const query = new URLSearchParams({ card: card.slug });
  const { owner } = await searchParams;
  if (owner === '1')
    query.set('owner', '1');
  permanentRedirect(`/?${query}`);
}
