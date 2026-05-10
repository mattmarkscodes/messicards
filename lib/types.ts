export interface NavigationItem {
  label: string;
  href: string;
}

export interface SocialLinks {
  twitter?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
}

export interface PlayerInfo {
  name: string;
  fullName: string;
  bio: string;
  nationality: string;
  position: string;
  achievements: string[];
}

export interface ThemeConfig {
  primary: string;
  secondary: string;
  accent: string;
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
  description: string;
  description2?: string;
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
  id: 'messi' | 'beckham' | 'ronaldo' | 'verde' | 'delealli';
  name: string;
  domain: string;
  player: PlayerInfo;
  theme: ThemeConfig;
  metadata: MetadataConfig;
  navigation: NavigationItem[];
  social: SocialLinks;
  narrativeSections: NarrativeSection[];
}
