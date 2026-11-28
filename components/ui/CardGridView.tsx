"use client";

import { getSiteConfig } from "@/lib/site-config";
import { CardData } from "@/lib/types";
import Image from "next/image";
import { CSSProperties, useState } from "react";
import { sortCards, type CardSortOrder } from "@/lib/card-sort";

interface CardWithSection extends CardData {
  sectionId: string;
  cardIndex: number;
}

interface CardGridViewProps {
  cards: CardWithSection[];
}

type CardFilter = "all" | CardData["team"] | "megacracks";

export function CardGridView({ cards }: CardGridViewProps) {
  const siteConfig = getSiteConfig();
  const [sortOrder, setSortOrder] = useState<CardSortOrder>("narrative");
  const [cardFilter, setCardFilter] = useState<CardFilter>("all");
  const isGrailCard = (card: CardWithSection) =>
    (card.role === "The Grail" || card.role === "True Rookie");
  const showcaseCards = cards.filter(isGrailCard);
  const regularCards = cards.filter((card) => !isGrailCard(card));
  const filteredCards = cardFilter === "megacracks"
    ? cards.filter((card) => card.series === "megacracks")
    : regularCards.filter((card) => cardFilter === "all" || card.team === cardFilter);
  const gridCards = sortCards(filteredCards, sortOrder);

  const scrollToCard = (sectionId: string, cardIndex: number) => {
    const cardId = `card-${sectionId}-${cardIndex}`;
    const element = document.getElementById(cardId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <>
      <div className="w-full py-2 sm:py-3 md:py-4 mb-16 sm:mb-20 md:mb-24 lg:mb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[95%] sm:max-w-[90%] md:max-w-4xl lg:max-w-5xl">
          {/* Messi collection grails */}
          {cardFilter !== "megacracks" && showcaseCards.length > 0 && (
            <section className="mb-10 sm:mb-12 md:mb-16" aria-labelledby="collection-showcase-title">
              <div className="mb-6 sm:mb-8 text-center">
                <p
                  className="mb-2 text-[0.65rem] sm:text-xs font-semibold uppercase tracking-[0.3em]"
                  style={{ color: siteConfig.theme.primary }}
                >
                  The Grails
                </p>
                <h2
                  id="collection-showcase-title"
                  className="text-3xl sm:text-4xl md:text-5xl font-normal"
                  style={{ fontFamily: "var(--font-pinyon-script)" }}
                >
                  Collection Showcase
                </h2>
              </div>

              <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 md:gap-10 max-w-3xl mx-auto">
                {showcaseCards.map((card) => (
                  <button
                    key={`${card.sectionId}-${card.cardIndex}`}
                    onClick={() => scrollToCard(card.sectionId, card.cardIndex)}
                    className="group relative self-start min-w-0 rounded-xl sm:rounded-2xl border border-black/10 bg-white p-2 sm:p-3 md:p-4 text-left shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(0,0,0,0.16)] focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer"
                    style={{
                      "--focus-ring-color": siteConfig.theme.primary,
                    } as CSSProperties}
                    aria-label={`View ${card.title} details`}
                  >
                    <div className="relative overflow-hidden rounded-lg sm:rounded-xl bg-gray-100">
                      {card.frontImage ? (
                        <div className="relative w-full" style={{ paddingBottom: "168.18%" }}>
                          <Image
                            src={card.frontImage}
                            alt={card.title}
                            fill
                            sizes="(max-width: 768px) 46vw, 360px"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                            priority
                          />
                        </div>
                      ) : (
                        <div className="relative w-full bg-gray-200" style={{ paddingBottom: "168.18%" }}>
                          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs">
                            No Image
                          </div>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                    </div>

                    <div className="px-1 pb-1 pt-3 sm:px-2 sm:pb-2 sm:pt-4">
                      <p
                        className="mb-1 text-[0.6rem] sm:text-xs font-semibold uppercase tracking-[0.18em]"
                        style={{ color: siteConfig.theme.primary }}
                      >
                        {card.role}
                      </p>
                      <h3 className="text-xs sm:text-base md:text-lg font-medium leading-snug">
                        {card.title}
                      </h3>
                      {card.psaGrade && (
                        <p className="mt-1.5 text-[0.65rem] sm:text-sm text-foreground/55">
                          {card.psaGrade}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          <div role="group" aria-label="Filter cards" className="flex flex-wrap justify-center gap-2 mb-3">
            {([
              ["all", "All"],
              ["club", "Club"],
              ["international", "Argentina"],
              ["megacracks", "MGK"],
            ] as const).map(([filter, label]) => (
              <button
                key={filter}
                type="button"
                aria-pressed={cardFilter === filter}
                aria-controls="collection-card-grid"
                onClick={() => setCardFilter(filter)}
                className="min-h-11 px-4 sm:px-5 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                style={{
                  borderColor: siteConfig.theme.primary,
                  backgroundColor: cardFilter === filter ? siteConfig.theme.primary : "transparent",
                  color: cardFilter === filter ? "#ffffff" : siteConfig.theme.primary,
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div role="group" aria-label="Sort cards" className="flex flex-wrap justify-center gap-2 mb-6 sm:mb-8">
            {([
              ["narrative", "Narrative"],
              ["chronological", "Chronological"],
              ["value", "Value"],
            ] as const).map(([order, label]) => (
              <button
                key={order}
                type="button"
                aria-pressed={sortOrder === order}
                aria-controls="collection-card-grid"
                onClick={() => setSortOrder(order)}
                className="min-h-11 px-4 sm:px-5 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                style={{
                  borderColor: siteConfig.theme.primary,
                  backgroundColor: sortOrder === order ? siteConfig.theme.primary : "transparent",
                  color: sortOrder === order ? "#ffffff" : siteConfig.theme.primary,
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {gridCards.length === 0 && (
            <p className="text-center text-foreground/60 py-8">No cards match this filter.</p>
          )}

          {/* Grid of Cards */}
          <div id="collection-card-grid" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {gridCards.map((card) => (
              <button
                key={`${card.sectionId}-${card.cardIndex}`}
                onClick={() => scrollToCard(card.sectionId, card.cardIndex)}
                className="group relative rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer"
                style={{
                  "--focus-ring-color": siteConfig.theme.primary,
                } as CSSProperties}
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
    </>
  );
}
