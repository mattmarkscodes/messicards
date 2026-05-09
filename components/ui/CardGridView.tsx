"use client";

import { getSiteConfig, getSiteId } from "@/lib/site-config";
import { CardData } from "@/lib/types";
import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "./Lightbox";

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
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Prepare all images for lightbox (verde site only)
  const allLightboxImages = cards.flatMap((card) => {
    const images = [];
    if (card.frontImage) {
      images.push({ src: card.frontImage, alt: `${card.title} - Front` });
    }
    if (card.backImage) {
      images.push({ src: card.backImage, alt: `${card.title} - Back` });
    }
    // Add duplicate images
    if (card.duplicateImages) {
      card.duplicateImages.forEach((dup, index) => {
        if (dup.frontImage) {
          images.push({ src: dup.frontImage, alt: `${card.title} - Duplicate ${index + 1} Front` });
        }
        if (dup.backImage) {
          images.push({ src: dup.backImage, alt: `${card.title} - Duplicate ${index + 1} Back` });
        }
      });
    }
    return images;
  });

  const scrollToCard = (sectionId: string, cardIndex: number) => {
    // For verde site, use simplified card ID
    const cardId = siteId === "verde" 
      ? `verde-card-${cardIndex}` 
      : `card-${sectionId}-${cardIndex}`;
    const element = document.getElementById(cardId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const openLightboxForCard = (cardIndex: number) => {
    // Calculate the starting image index for this card
    let imageIndex = 0;
    for (let i = 0; i < cardIndex; i++) {
      const card = cards[i];
      if (card.frontImage) imageIndex++;
      if (card.backImage) imageIndex++;
      if (card.duplicateImages) {
        card.duplicateImages.forEach((dup) => {
          if (dup.frontImage) imageIndex++;
          if (dup.backImage) imageIndex++;
        });
      }
    }
    setLightboxIndex(imageIndex);
    setLightboxOpen(true);
  };

  return (
    <>
      <div className="w-full py-2 sm:py-3 md:py-4 mb-16 sm:mb-20 md:mb-24 lg:mb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[95%] sm:max-w-[90%] md:max-w-4xl lg:max-w-5xl">
          {/* Grid of Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {cards.map((card, index) => (
              <button
                key={index}
                onClick={() => {
                  // Verde site: open lightbox directly
                  // Other sites: scroll to card detail
                  if (siteId === "verde") {
                    openLightboxForCard(index);
                  } else {
                    scrollToCard(card.sectionId, card.cardIndex);
                  }
                }}
                className="group relative rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer"
                style={{ 
                  ["--focus-ring-color" as any]: siteConfig.theme.primary,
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
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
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

      {/* Lightbox - Only for verde site */}
      {siteId === "verde" && (
        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          images={allLightboxImages}
          currentIndex={lightboxIndex}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
