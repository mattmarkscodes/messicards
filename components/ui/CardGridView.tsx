"use client";

import { getSiteConfig, getSiteId } from "@/lib/site-config";
import { CardData } from "@/lib/types";
import Image from "next/image";

interface CardWithSection extends CardData {
  sectionId: string;
  cardIndex: number;
}

interface CardGridViewProps {
  cards: CardWithSection[];
}

export function CardGridView({ cards }: CardGridViewProps) {
  const siteConfig = getSiteConfig();
  const siteId = getSiteId();

  const scrollToCard = (sectionId: string, cardIndex: number) => {
    const cardId = `card-${sectionId}-${cardIndex}`;
    const element = document.getElementById(cardId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="w-full py-8 sm:py-10 md:py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Title */}
        <h2
          className="mb-6 sm:mb-8 md:mb-10 text-3xl sm:text-4xl md:text-5xl font-normal text-center"
          style={{
            fontFamily: "var(--font-pinyon-script)",
            color: siteConfig.theme.primary,
          }}
        >
          Complete Collection
        </h2>

        {/* Grid of Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {cards.map((card, index) => (
            <button
              key={index}
              onClick={() => scrollToCard(card.sectionId, card.cardIndex)}
              className="group relative rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer"
              style={{ 
                focusRingColor: siteConfig.theme.primary,
              }}
              aria-label={`View ${card.title} details`}
            >
              {/* Card Image */}
              {card.frontImage ? (
                <div className="relative w-full" style={{ paddingBottom: "168.18%" }}>
                  <Image
                    src={card.frontImage}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16.66vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="relative w-full bg-gray-200" style={{ paddingBottom: "168.18%" }}>
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs">
                    No Image
                  </div>
                </div>
              )}

              {/* Hover Overlay */}
              <div
                className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center"
              >
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div
                    className="px-3 py-1.5 rounded-full text-white text-xs font-medium"
                    style={{ backgroundColor: siteConfig.theme.primary }}
                  >
                    View Details
                  </div>
                </div>
              </div>

              {/* Card Title (shown on hover) */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-medium line-clamp-2 text-center">
                  {card.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
