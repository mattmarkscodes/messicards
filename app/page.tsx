import { getSiteConfig } from "@/lib/site-config";
import { CardItem } from "@/components/ui/CardItem";
import * as messiCards from "@/data/messi";

export default function Home() {
  const siteConfig = getSiteConfig();
  
  // Map section IDs to their card data
  const sectionCards: Record<string, any[]> = {
    "emergence": messiCards.emergenceCards,
    "ascent": messiCards.ascentCards,
    "dominance": messiCards.dominanceCards,
    "international-pursuit": messiCards.internationalPursuitCards,
    "credence": messiCards.credenceCards,
    "culmination": messiCards.culminationCards,
    "reverence": messiCards.reverenceCards,
  };

  return (
    <>
      <div className="container mx-auto px-4 py-24 md:py-32">
      {/* Hero Section */}
      <section className="mb-24 text-center">
        <h1 
          className="mb-8 text-7xl md:text-8xl font-normal leading-tight"
          style={{ 
            fontFamily: "var(--font-pinyon-script)",
            color: siteConfig.theme.primary 
          }}
        >
          {siteConfig.name}
        </h1>
        <p className="mx-auto max-w-3xl text-lg md:text-xl font-light leading-relaxed tracking-wide text-foreground/80">
          {siteConfig.metadata.description}
        </p>
        
        {/* Navigation Pills */}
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
        <nav className="mt-48 flex flex-wrap justify-center gap-3">
          <a href="#emergence" className={`nav-pill-${siteConfig.id} px-6 py-3 rounded-full border-2 text-sm font-medium transition-all`}>
            Emergence
          </a>
          <a href="#ascent" className={`nav-pill-${siteConfig.id} px-6 py-3 rounded-full border-2 text-sm font-medium transition-all`}>
            Ascent
          </a>
          <a href="#dominance" className={`nav-pill-${siteConfig.id} px-6 py-3 rounded-full border-2 text-sm font-medium transition-all`}>
            Dominance
          </a>
          <a href="#international-pursuit" className={`nav-pill-${siteConfig.id} px-6 py-3 rounded-full border-2 text-sm font-medium transition-all`}>
            International Pursuit
          </a>
          <a href="#credence" className={`nav-pill-${siteConfig.id} px-6 py-3 rounded-full border-2 text-sm font-medium transition-all`}>
            Credence
          </a>
          <a href="#culmination" className={`nav-pill-${siteConfig.id} px-6 py-3 rounded-full border-2 text-sm font-medium transition-all`}>
            Culmination
          </a>
          <a href="#reverence" className={`nav-pill-${siteConfig.id} px-6 py-3 rounded-full border-2 text-sm font-medium transition-all`}>
            Reverence
          </a>
        </nav>
      </section>
    </div>

    {/* Narrative Sections */}
    {siteConfig.narrativeSections.map((section) => (
      <section 
        key={section.id} 
        id={section.id}
        className="w-full"
      >
        {/* Gradient Header */}
        <div 
          className="w-full pt-12 pb-8 md:pt-16 md:pb-12"
          style={{ 
            background: `linear-gradient(to bottom, ${siteConfig.theme.primary} 0%, #ffffff 100%)`
          }}
        >
          <div className="container mx-auto px-4">
            <h2 
              className="mb-8 text-7xl md:text-8xl font-normal text-center text-white leading-tight"
              style={{ fontFamily: "var(--font-pinyon-script)" }}
            >
              {section.title}
            </h2>
            <div 
              className="mx-auto max-w-5xl backdrop-blur-xl bg-white/20 border border-white/40 rounded-2xl px-8 py-6 md:px-12 md:py-8"
              style={{ backdropFilter: "blur(16px)" }}
            >
              <p className="text-center text-base md:text-lg font-light leading-relaxed text-gray-900 mb-6">
                {section.description}
              </p>
              {section.description2 && (
                <p className="text-center text-base md:text-lg font-light leading-relaxed text-gray-900">
                  {section.description2}
                </p>
              )}
            </div>
          </div>
        </div>
        
        {/* Card Container - White Background */}
        <div className="w-full bg-white py-8 md:py-12">
          <div className="container mx-auto px-4 space-y-8">
            {/* Render cards from data */}
            {sectionCards[section.id]?.length > 0 ? (
              sectionCards[section.id].map((card, index) => (
                <CardItem key={index} {...card} />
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
    </>
  );
}
