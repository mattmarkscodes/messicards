import { getSiteConfig, getSiteId } from "@/lib/site-config";
import { CardItem } from "@/components/ui/CardItem";
import { CardGridView } from "@/components/ui/CardGridView";
import { CardData } from "@/lib/types";
import * as messiCards from "@/data/messi";
import { verdeCards } from "@/data/verde";

export default function Home() {
  const siteConfig = getSiteConfig();
  const siteId = getSiteId();
  
  const sectionCards: Record<string, CardData[]> = siteId === "messi"
    ? {
        emergence: messiCards.emergenceCards,
        dominance: messiCards.dominanceCards,
        "international-pursuit": messiCards.internationalPursuitCards,
        culmination: messiCards.culminationCards,
        coronation: messiCards.coronationCards,
        reverence: messiCards.reverenceCards,
      }
    : {};
  const allCards: CardData[] = siteId === "verde" ? verdeCards : [];

  // Flatten all section cards into a single array for grid view (with section metadata)
  // For verde site, use allCards directly; for others, use sectionCards
  const gridCards = siteId === "verde" 
    ? allCards.map((card, index) => ({
        ...card,
        sectionId: "verde",
        cardIndex: index,
      }))
    : Object.entries(sectionCards).flatMap(([sectionId, cards]) =>
        cards.map((card, index) => ({
          ...card,
          sectionId,
          cardIndex: index,
        }))
      );

  return (
    <>
      <div className={`container mx-auto px-4 sm:px-6 lg:px-8 ${siteId === "verde" ? "pt-16 sm:pt-20 md:pt-24 lg:pt-32 pb-16 sm:pb-20 md:pb-24 lg:pb-32" : "py-16 sm:py-20 md:py-24 lg:py-32"}`}>
      {/* Hero Section */}
      <section className={`text-center ${siteId === "verde" ? "" : "mb-16 sm:mb-20 md:mb-24"}`}>
        <h1 
          className="mb-6 sm:mb-8 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-tight"
          style={{ 
            fontFamily: "var(--font-pinyon-script)",
            color: siteConfig.theme.primary 
          }}
        >
          {siteConfig.name}
        </h1>
        {siteId !== "verde" && (
          <p className="mx-auto max-w-[90%] sm:max-w-2xl lg:max-w-3xl text-base sm:text-lg md:text-xl font-light leading-relaxed tracking-wide text-foreground/80">
            {siteConfig.metadata.description}
          </p>
        )}
        
        {/* Navigation Pills - Only show for sites with narrative sections */}
        {siteConfig.narrativeSections.length > 0 && (
          <>
            <style dangerouslySetInnerHTML={{__html: `
              .nav-pill-${siteConfig.id} {
                border-color: ${siteConfig.theme.primary};
                color: ${siteConfig.theme.primary};
              }
              .nav-pill-${siteConfig.id}:hover {
                background-color: ${siteConfig.theme.primary};
                color: #ffffff;
              }
            `}} />
            <nav className="mt-12 sm:mt-16 md:mt-20 mb-4 sm:mb-5 md:mb-6 flex flex-wrap justify-center gap-2 sm:gap-3">
              {siteConfig.narrativeSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`nav-pill-${siteConfig.id} px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full border-2 text-xs sm:text-sm font-medium transition-all`}
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </>
        )}
      </section>
    </div>

    {/* Card Grid View - Show all cards before narrative sections */}
    {gridCards.length > 0 && <CardGridView cards={gridCards} />}

    {/* Narrative Sections (for sites with narrative structure) */}
    {siteConfig.narrativeSections.map((section) => (
      <section 
        key={section.id} 
        id={section.id}
        className="w-full"
      >
        {/* Gradient Header */}
        <div 
          className="w-full pt-8 sm:pt-10 md:pt-12 lg:pt-16 pb-6 sm:pb-7 md:pb-8 lg:pb-12"
          style={{ 
            background: `linear-gradient(to bottom, ${siteConfig.theme.primary} 0%, #ffffff 100%)`
          }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 
              className="mb-6 sm:mb-7 md:mb-8 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-center text-white leading-tight"
              style={{ fontFamily: "var(--font-pinyon-script)" }}
            >
              {section.title}
            </h2>
          </div>
        </div>
        
        {/* Card Container - White Background */}
        <div className="w-full bg-white py-6 sm:py-7 md:py-8 lg:py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-7 md:space-y-8">
            {/* Render cards from data */}
            {sectionCards[section.id]?.length > 0 ? (
              sectionCards[section.id].map((card, index) => (
                <div key={index} id={`card-${section.id}-${index}`}>
                  <CardItem {...card} />
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 italic">
                No cards available for this section yet.
              </p>
            )}
          </div>
        </div>
      </section>
    ))}

    {/* Simple Card List (for sites without narrative sections) */}
    {/* Verde site: only shows grid, no individual card items */}
    {siteConfig.narrativeSections.length === 0 && allCards.length > 0 && siteId !== "verde" && (
      <div className="w-full py-6 sm:py-7 md:py-8 lg:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-7 md:space-y-8">
          {allCards.map((card, index) => (
            <div key={index} id={`verde-card-${index}`}>
              <CardItem {...card} />
            </div>
          ))}
        </div>
      </div>
    )}
    </>
  );
}
