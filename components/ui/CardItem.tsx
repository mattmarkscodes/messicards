"use client";

import { getSiteConfig, getSiteId } from "@/lib/site-config";
import { CardData } from "@/lib/types";
import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "./Lightbox";

export function CardItem({
  team,
  club,
  title, 
  tier = "Tier 1", 
  psaGrade = "PSA 10", 
  role = "Rookie Card",
  description,
  frontImage,
  backImage,
  duplicateImages
}: CardData) {
  const siteConfig = getSiteConfig();
  const siteId = getSiteId();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Prepare images for lightbox - include main card and duplicates
  const lightboxImages = [
    { src: frontImage || "", alt: `${title} - Front` },
    { src: backImage || "", alt: `${title} - Back` }
  ].filter(img => img.src); // Only include images that exist
  
  // Add duplicate images to lightbox
  if (duplicateImages) {
    duplicateImages.forEach((dup, index) => {
      if (dup.frontImage) {
        lightboxImages.push({ src: dup.frontImage, alt: `${title} - Duplicate ${index + 1} Front` });
      }
      if (dup.backImage) {
        lightboxImages.push({ src: dup.backImage, alt: `${title} - Duplicate ${index + 1} Back` });
      }
    });
  }

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };
  
  // Determine glass color and border based on site and team
  let glassStyle;
  let textColor = "text-gray-900"; // Default dark text
  
  // Verde site uses green theme for all cards
  if (siteId === "verde") {
    glassStyle = {
      background: "rgba(0, 177, 64, 0.15)", // Verde green with transparency
      border: "2px solid rgb(0, 177, 64)" // Solid verde green
    };
    textColor = "text-white"; // White text for verde site
  } else if (team === "international") {
    // Argentina blue (unchanged)
    glassStyle = {
      background: "rgba(30, 144, 255, 0.1)", // Argentina blue
      border: "2px solid rgb(30, 144, 255)" // Solid Argentina blue
    };
  } else {
    // Club cards - check specific club
    switch (club) {
      case "psg":
        glassStyle = {
          background: "rgba(0, 32, 91, 0.1)", // PSG dark blue
          border: "2px solid rgb(0, 32, 91)" // Solid PSG blue
        };
        break;
      case "miami":
        glassStyle = {
          background: "rgba(255, 105, 180, 0.15)", // Inter Miami hot pink
          border: "2px solid rgb(255, 105, 180)" // Solid hot pink
        };
        break;
      case "barcelona":
      default:
        // Barcelona red (unchanged - default for club cards)
        glassStyle = {
          background: "rgba(165, 0, 68, 0.1)", // Barcelona red/garnet
          border: "2px solid rgb(165, 0, 68)" // Solid Barcelona red
        };
    }
  }

  return (
    <>
      <div 
        className="backdrop-blur-xl rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 max-w-[95%] sm:max-w-[90%] md:max-w-4xl lg:max-w-5xl mx-auto"
        style={{ 
          backdropFilter: "blur(16px)",
          ...glassStyle
        }}
      >
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 md:gap-6 lg:gap-8">
        {/* Card Images */}
        <div className={`flex gap-4 flex-shrink-0 w-full lg:w-auto justify-center lg:justify-start ${siteId === "verde" && duplicateImages ? "lg:w-auto" : siteId === "verde" ? "lg:w-[280px]" : ""}`}>
          {/* Front of Card */}
          <div 
            className={`relative rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity w-full ${siteId === "verde" ? "lg:max-w-[280px] lg:w-[280px]" : "lg:max-w-[220px] lg:w-[220px]"}`}
            onClick={() => frontImage && openLightbox(0)}
          >
            {frontImage ? (
              <Image
                src={frontImage}
                alt={`${title} - Front`}
                width={siteId === "verde" ? 280 : 220}
                height={siteId === "verde" ? 470 : 370}
                className="w-full h-auto"
                sizes={siteId === "verde" ? "(max-width: 1024px) 100vw, 280px" : "(max-width: 1024px) 100vw, 220px"}
              />
            ) : (
              <div className="w-full" style={{ paddingBottom: '168.18%' }}>
                <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-sm">
                  Front
                </div>
              </div>
            )}
          </div>
          
          {/* Duplicate Cards - Show like front/back on Messi site */}
          {duplicateImages && duplicateImages.map((dup, index) => {
            const lightboxStartIndex = 2 + (index * 2); // After main front and back
            return (
              <div 
                key={index}
                className={`relative rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity w-full ${siteId === "verde" ? "lg:max-w-[280px] lg:w-[280px]" : "lg:max-w-[220px] lg:w-[220px]"} hidden lg:block`}
                onClick={() => dup.frontImage && openLightbox(lightboxStartIndex)}
              >
                {dup.frontImage ? (
                  <Image
                    src={dup.frontImage}
                    alt={`${title} - Duplicate ${index + 1}`}
                    width={siteId === "verde" ? 280 : 220}
                    height={siteId === "verde" ? 470 : 370}
                    className="w-full h-auto"
                    sizes={siteId === "verde" ? "280px" : "220px"}
                  />
                ) : null}
              </div>
            );
          })}
          
          {/* Back of Card - Hidden on mobile/tablet and verde site */}
          {siteId !== "verde" && (
            <div 
              className="relative rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity w-[220px] hidden lg:block"
              onClick={() => backImage && openLightbox(1)}
            >
              {backImage ? (
                <Image
                  src={backImage}
                  alt={`${title} - Back`}
                  width={220}
                  height={370}
                  className="w-full h-auto"
                  sizes="220px"
                />
              ) : (
                <div className="w-full" style={{ paddingBottom: '168.18%' }}>
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-sm">
                    Back
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Card Details */}
        <div className="flex-1 flex flex-col">
          {/* Title */}
          <h3 className={`text-lg sm:text-xl md:text-2xl font-medium ${textColor} mb-2 sm:mb-3`}>
            {title}
          </h3>

          {/* Attributes Pills */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
            <span 
              className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: siteConfig.theme.primary }}
            >
              {tier}
            </span>
            <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium bg-gray-700 text-white">
              {psaGrade}
            </span>
          </div>

          {/* Role Callout */}
          {role && (
            <div className="mb-2 sm:mb-3">
              <span className="inline-block px-2.5 sm:px-3 py-0.5 sm:py-1 bg-white text-gray-700 text-xs sm:text-sm font-medium rounded">
                {role}
              </span>
            </div>
          )}

          {/* Description */}
          <p className={`text-xs sm:text-sm md:text-base ${textColor === "text-white" ? "text-white/90" : "text-gray-700"} leading-relaxed`}>
            {description}
          </p>
        </div>
      </div>

        </div>

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
