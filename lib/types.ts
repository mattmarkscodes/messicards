export type SiteId = "messi" | "verde" | "delealli";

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
  title: string;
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
