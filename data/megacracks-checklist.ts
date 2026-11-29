/**
 * Exact target list is pending the collector's spreadsheet.
 * Add one entry per target, including raw holdings. Never infer missing ownership
 * from absence in the public graded collection. Exclude commemorative sets.
 */
export interface MegacracksTarget {
  id: string;
  season: string;
  title: string;
  cardNumber: string;
  kind: 'base' | 'insert';
  status: 'owned-graded' | 'owned-raw' | 'missing';
  cardId?: string;
  grade?: string;
}
export const megacracksChecklist: MegacracksTarget[] = [];
