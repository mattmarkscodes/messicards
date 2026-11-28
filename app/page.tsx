import { getSiteConfig } from "@/lib/site-config";
import { CardItem } from "@/components/ui/CardItem";
import { CardGridView } from "@/components/ui/CardGridView";
import { CardData } from "@/lib/types";
import * as messiCards from "@/data/messi";

export default function Home() {
  const siteConfig = getSiteConfig();
  const sectionCards: Record<string, CardData[]> = {
    emergence: messiCards.emergenceCards,
    dominance: messiCards.dominanceCards,
    "international-pursuit": messiCards.internationalPursuitCards,
    culmination: messiCards.culminationCards,
    coronation: messiCards.coronationCards,
    reverence: messiCards.reverenceCards,
  };

  // Share one ordered list between the grid and continuous card details.
  const collectionCards = siteConfig.narrativeSections.flatMap((section) =>
    (sectionCards[section.id] ?? []).map((card, index) => ({
      ...card,
      era: section.title,
      sectionId: section.id,
      cardIndex: index,
    }))
  );

  return (
    <>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24 lg:py-32">
      {/* Hero Section */}
      <section className="text-center mb-16 sm:mb-20 md:mb-24">
        <h1 
          className="mb-6 sm:mb-8 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-tight"
          style={{ 
            fontFamily: "var(--font-pinyon-script)",
            color: siteConfig.theme.primary 
          }}
        >
          {siteConfig.name}
        </h1>
        <p className="mx-auto max-w-[90%] sm:max-w-2xl lg:max-w-3xl text-base sm:text-lg md:text-xl font-light leading-relaxed tracking-wide text-foreground/80">
          {siteConfig.metadata.description}
        </p>
        
        {/* Navigation pills are preserved in components/layout/NavigationPills.tsx. */}
      </section>
    </div>

    {/* Card grid links to the matching detail view below. */}
    {collectionCards.length > 0 && <CardGridView cards={collectionCards} />}

    {/* Continuous card details, with the era shown on each card. */}
    <section aria-label="Card details" className="w-full bg-white py-6 sm:py-7 md:py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-7 md:space-y-8">
        {collectionCards.map(({ sectionId, cardIndex, ...card }) => (
          <div key={`${sectionId}-${cardIndex}`} id={`card-${sectionId}-${cardIndex}`}>
            <CardItem {...card} />
          </div>
        ))}
      </div>
    </section>
    </>
  );
}
