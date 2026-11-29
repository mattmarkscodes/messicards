import 'server-only';
import { collection } from '@/data';
import { valueOrder } from '@/data/value-order';
import siteConfig from '@/config/site';
import type { CollectionCard } from './collection-types';
const ranks = new Map(valueOrder.map((id, index) => [id, index]));
const chapters = new Map(siteConfig.narrativeSections.map((section, index) => [section.id, index]));
/** Public records contain no prices, purchase details, or upgrade intentions. */
export function getCollection(): CollectionCard[] {
  return [...collection].sort((a, b) => (chapters.get(a.eraId) ?? Infinity) - (chapters.get(b.eraId) ?? Infinity) || a.narrativeOrder - b.narrativeOrder).map((card, index) => ({ ...card, narrativeOrder: index, valueOrder: ranks.get(card.id) ?? valueOrder.length + index }));
}
