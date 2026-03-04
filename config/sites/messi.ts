import { SiteConfig } from "@/lib/types";
import { sharedNavigation, sharedThemeDefaults } from "../shared";

const messiConfig: SiteConfig = {
  id: "messi",
  name: "The Messi Card Collection",
  domain: "messicards.com",
  player: {
    name: "Messi",
    fullName: "Lionel Andrés Messi",
    bio: "Widely regarded as one of the greatest players of all time, Messi has won a record eight Ballon d'Or awards and led Argentina to World Cup glory in 2022.",
    nationality: "Argentina",
    position: "Forward",
    achievements: [
      "8x Ballon d'Or Winner",
      "2022 FIFA World Cup Champion",
      "4x UEFA Champions League Winner",
      "10x La Liga Champion",
      "All-time top scorer for Barcelona",
    ],
  },
  theme: {
    primary: "#1E90FF", // Argentina blue
    secondary: "#87CEEB", // Sky blue
    accent: "#FFD700", // Gold
    ...sharedThemeDefaults,
  },
  metadata: {
    title: "The Messi Card Collection",
    description:
      "This collection documents Lionel Messi's full arc — emergence, ascent, dominance, international pursuit, credence, culmination, and reverence — using culturally authentic, era-correct, and visually authoritative artifacts.",
    ogImage: "/messi/og-image.jpg",
    keywords: [
      "Messi cards",
      "Lionel Messi",
      "soccer cards",
      "trading cards",
      "collectibles",
      "Argentina",
      "Barcelona",
      "PSG",
      "Inter Miami",
    ],
  },
  navigation: sharedNavigation,
  social: {
    twitter: "https://twitter.com/leomessi",
    instagram: "https://instagram.com/leomessi",
    facebook: "https://facebook.com/leomessi",
  },
  narrativeSections: [
    {
      id: "emergence",
      title: "Emergence",
      description:
      "We commence with the era of emergence, a period that captures Messi before his inevitable rise to stardom. These cards characterize his arrival: the raw energy of his youth and the first tangible evidence of an unprecedented talent entering the sport.",
      description2:
      "Messi’s most sought-after and valuable cards belong to this era. Most notable are the 2004-2005 Megacracks cards, including the universally recognized “true rookie” card, the #71bis. The Barcelona team set features three cards: the #35 Base, #62 Acción, and #89 Autografó.",
    },
    {
      id: "ascent",
      title: "Ascent",
      description: 
      "The promise of Emergence has resolved into responsibility: the club is no longer nurturing him — it is building around him. From securing the coveted #10 jersey number, to achieving the first treble in the history of Spanish football. Ascent captures Messi's climb and transition into the tactical focal point of Guardiola's dominant team.",
    },
    {
      id: "dominance",
      title: "Dominance",
      description:
      "Dominance represents the period where Messi is no longer proving anything — he is setting the terms of the sport. This is not potential, not ascent, not pursuit. This is the era where outcomes bend around him. It's about accumulation, inevitability, and authority. The game is no longer asking questions of Messi; Messi is answering questions about football itself.",
    },
    {
      id: "international-pursuit",
      title: "International Pursuit",
      description:
      "This section characterizes the long, unresolved chase — greatness proven at club level, but still searching for legitimacy on the world’s biggest stage. With representation from all five World Cups that Messi has participated in, these cards depict effort, responsibility, expectation, and burden. Continuous motion and pursuit without immediate resolution.",
    },
    {
      id: "credence",
      title: "Credence",
      description:
      "Credence is not about achievement; it’s about belief that is no longer questioned. This section exists after doubt and before legacy. It answers the question: Who is allowed to speak with final authority? Credence is granted, not chased.",
    },
    {
      id: "culmination",
      title: "Culmination",
      description:
      "Culmination is emotional resolution — the world finally catching up to what was always true.",
    },
    {
      id: "reverence",
      title: "Reverence",
      description:
      "Reverence is not about achievement. It is not about dominance, validation, or completion. Reverence exists after the argument is already won. This section captures how the world responds to Messi once debate is over — when moments are commemorated not because they decide history, but because history has already decided.",
    },
  ],
};

export default messiConfig;
