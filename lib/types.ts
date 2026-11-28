export type SiteId = "messi";

export interface ThemeConfig {
  primary: string;
  background: string;
  foreground: string;
}

export interface MetadataConfig {
  title: string;
  description: string;
  ogImage: string;
  keywords: string[];
}

export interface NarrativeSection {
  id: string;
  title: string;
}

export interface CardData {
  team: "club" | "international";
  club?: "barcelona" | "psg" | "miami";
  series?: "megacracks";
  title: string;
  /** Release year; use the first year for season-based sets. */
  year: number;
  /** Dollar value used for descending grid sorting; not displayed on cards. */
  value?: number;
  tier?: string;
  psaGrade?: string;
  role?: string;
  description: string;
  frontImage?: string;
  backImage?: string;
  // Support for duplicate cards (e.g., multiple copies of same card)
  duplicateImages?: Array<{
    frontImage: string;
    backImage?: string;
    description?: string;
  }>;
}

export interface SiteConfig {
  id: SiteId;
  name: string;
  theme: ThemeConfig;
  metadata: MetadataConfig;
  narrativeSections: NarrativeSection[];
}
