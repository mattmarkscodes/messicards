"use client";

import { getSiteConfig } from "@/lib/site-config";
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
  backImage
}: CardData) {
  const siteConfig = getSiteConfig();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Prepare images for lightbox
  const lightboxImages = [
    { src: frontImage || "", alt: `${title} - Front` },
    { src: backImage || "", alt: `${title} - Back` }
  ].filter(img => img.src); // Only include images that exist

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };
  
  // Determine glass color and border based on team and specific club
  let glassStyle;
  
  if (team === "international") {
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
        className="backdrop-blur-xl rounded-2xl p-6 md:p-8 max-w-5xl mx-auto"
        style={{ 
          backdropFilter: "blur(16px)",
          ...glassStyle
        }}
      >
        <div className="flex flex-col md:flex-row gap-6 md:gap-8">
        {/* Card Images */}
        <div className="flex gap-4 md:gap-6 flex-shrink-0">
          {/* Front of Card */}
          <div 
            className="relative bg-gray-200 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
            style={{ width: '220px', height: '370px' }}
            onClick={() => frontImage && openLightbox(0)}
          >
            {frontImage ? (
              <Image
                src={frontImage}
                alt={`${title} - Front`}
                fill
                className="object-cover"
                sizes="220px"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">
                Front
              </div>
            )}
          </div>
          {/* Back of Card */}
          <div 
            className="relative bg-gray-200 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
            style={{ width: '220px', height: '370px' }}
            onClick={() => backImage && openLightbox(1)}
          >
            {backImage ? (
              <Image
                src={backImage}
                alt={`${title} - Back`}
                fill
                className="object-cover"
                sizes="220px"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">
                Back
              </div>
            )}
          </div>
        </div>

        {/* Card Details */}
        <div className="flex-1 flex flex-col">
          {/* Title */}
          <h3 className="text-xl md:text-2xl font-medium text-gray-900 mb-3">
            {title}
          </h3>

          {/* Attributes Pills */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span 
              className="px-3 py-1 rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: siteConfig.theme.primary }}
            >
              {tier}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-700 text-white">
              {psaGrade}
            </span>
          </div>

          {/* Role Callout */}
          {role && (
            <div className="mb-3">
              <span className="inline-block px-3 py-1 bg-white text-gray-700 text-sm font-medium rounded">
                {role}
              </span>
            </div>
          )}

          {/* Description */}
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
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
