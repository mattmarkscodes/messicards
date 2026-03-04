import { SiteConfig } from "@/lib/types";
import { sharedNavigation, sharedThemeDefaults } from "../shared";

const ronaldoConfig: SiteConfig = {
  id: "ronaldo",
  name: "The Ronaldo Card Collection",
  domain: "ronaldocards.com",
  player: {
    name: "Ronaldo",
    fullName: "Cristiano Ronaldo dos Santos Aveiro",
    bio: "One of the greatest footballers of all time, known for his incredible athleticism, goal-scoring ability, and dedication. A five-time Ballon d'Or winner and all-time leading scorer in Champions League history.",
    nationality: "Portugal",
    position: "Forward",
    achievements: [
      "5x Ballon d'Or Winner",
      "5x UEFA Champions League Winner",
      "2016 UEFA European Championship Winner",
      "All-time top scorer in Champions League",
      "All-time top international goal scorer",
    ],
  },
  theme: {
    primary: "#FF0000", // Portugal red
    secondary: "#006600", // Portugal green
    accent: "#FFD700", // Gold
    ...sharedThemeDefaults,
  },
  metadata: {
    title: "The Ronaldo Card Collection",
    description:
      "Browse the ultimate Cristiano Ronaldo trading card collection. From Manchester United to Real Madrid and Juventus, find rare CR7 collectibles and memorabilia.",
    ogImage: "/ronaldo/og-image.jpg",
    keywords: [
      "Ronaldo cards",
      "Cristiano Ronaldo",
      "CR7",
      "soccer cards",
      "trading cards",
      "collectibles",
      "Portugal",
      "Manchester United",
      "Real Madrid",
      "Juventus",
    ],
  },
  navigation: sharedNavigation,
  social: {
    twitter: "https://twitter.com/cristiano",
    instagram: "https://instagram.com/cristiano",
    facebook: "https://facebook.com/cristiano",
    youtube: "https://youtube.com/c/cristiano",
  },
  narrativeSections: [
    {
      id: "emergence",
      title: "Emergence",
      description: "From Madeira to Manchester. The raw talent and determination that caught Sir Alex Ferguson's eye, captured in rare Sporting CP and early United cards.",
    },
    {
      id: "ascent",
      title: "Ascent",
      description: "Becoming a Red Devil. Premier League dominance and the first Ballon d'Or, immortalized in iconic Manchester United collectibles from 2006-2009.",
    },
    {
      id: "dominance",
      title: "Dominance",
      description: "The Real Madrid era. Record-breaking goal-scoring and four Champions League titles, documented through premium Galáctico trading cards.",
    },
    {
      id: "international-pursuit",
      title: "International Pursuit",
      description: "Leading Portugal to glory. Euro 2016 triumph and becoming the all-time international top scorer, preserved in exclusive national team cards.",
    },
    {
      id: "credence",
      title: "Credence",
      description: "Italian excellence at Juventus. Serie A dominance and continued brilliance in his 30s, captured in rare Italian league collectibles.",
    },
    {
      id: "culmination",
      title: "Culmination",
      description: "Return to Manchester and beyond. Full-circle moments and record-breaking achievements, celebrated in special edition cards.",
    },
    {
      id: "reverence",
      title: "Reverence",
      description: "CR7 legacy and legend. The most followed athlete on social media and an inspiration to millions, preserved in museum-quality memorabilia.",
    },
  ],
};

export default ronaldoConfig;
