export interface Population {
  atGrade?: number;
  /** Gem-mint count across multiple grading companies; never inferred from PSA 10s. */
  gems?: number;
  /** Total graded population across multiple grading companies. */
  total?: number;
  asOf?: string;
  kind: 'card' | 'autograph';
}
export interface CollectionCard {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  year: number;
  season: string;
  set: string;
  cardNumber?: string;
  team: 'club' | 'international';
  club: 'barcelona' | 'psg' | 'miami' | 'argentina';
  era: string;
  eraId: string;
  narrativeOrder: number;
  valueOrder: number;
  condition: 'graded' | 'raw';
  gradingCompany?: string;
  grade?: string;
  gradeLabel: string;
  /** Optional public certificate details, applied from reviewed collector notes. */
  certNumber?: string;
  certUrl?: string;
  population?: Population;
  serial?: string;
  series?: 'megacracks';
  checklistGroup?: 'base' | 'insert' | 'commemorative';
  grail?: 'rookie' | 'one-of-one';
  purpose: string;
  description: string;
  tags: string[];
  frontImage?: string;
  backImage?: string;
  extraImages: {
    src: string;
    alt: string;
  }[];
}
export interface OwnerRecord {
  cost?: number;
  value?: number;
  purchaseDate?: string;
  source?: string;
  valueAsOf?: string;
  upgrade?: {
    active: boolean;
    target?: string;
    budget?: number;
    notes?: string;
  };
  notes?: string;
}
export interface OwnerLedger {
  currency: 'USD';
  records: Record<string, OwnerRecord>;
}
