"use client";

import { useEffect, useState } from "react";

interface ParallaxCardScrollProps {
  siteId: string;
}

export function ParallaxCardScroll({ siteId }: ParallaxCardScrollProps) {
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);

  // Get all card images from public/verde/scrolling directory (cropped versions)
  const cardImages = [
    "/verde/scrolling/bukari_chrome_auto.jpeg",
    "/verde/scrolling/uzuni_chrome_auto.jpeg",
    "/verde/scrolling/vazquez_chrome_1009.jpeg",
    "/verde/scrolling/wolff_1958.jpeg",
    "/verde/scrolling/wolff_chrome_199.jpeg",
    "/verde/scrolling/wolff_chrome_black_1001.jpeg",
    "/verde/scrolling/wolff_chrome_orange_2511.jpeg",
    "/verde/scrolling/wolff_chrome_purple_7536.jpeg",
    "/verde/scrolling/wolff_chrome_redwave_0505.jpeg",
    "/verde/scrolling/wolff_finest_1004.jpeg",
    "/verde/scrolling/wolff_firstgoal.jpeg",
    "/verde/scrolling/wolff_pp_75.jpeg",
    "/verde/scrolling/wolff_pp_99.jpeg",
    "/verde/scrolling/wolff_total_10.jpeg",
    "/verde/scrolling/wolff_total_1325.jpeg",
    "/verde/scrolling/wolff_total_1350.jpeg",
  ];

  // Shuffle array function
  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Create shuffled rows - memoized with useState to shuffle once per mount
  const [row1Cards] = useState(() => {
    const shuffled = shuffleArray(cardImages);
    return [...shuffled, ...shuffled, ...shuffled];
  });

  const [row2Cards] = useState(() => {
    const shuffled = shuffleArray(cardImages);
    return [...shuffled, ...shuffled, ...shuffled];
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate horizontal offsets based on scroll position
  // Row 1: moves left as you scroll down (negative)
  // Row 2: moves right as you scroll down (positive), starts off-screen to the left
  const row1Offset = -(scrollY * 0.5);
  const row2Offset = scrollY * 0.3 - 1000; // Start 1000px off-screen to the left

  // Don't render cards until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="w-full overflow-hidden py-12 sm:py-16 md:py-20 bg-black">
        <div className="mb-6 sm:mb-8 md:mb-10">
          <div className="flex gap-4 sm:gap-6 md:gap-8" style={{ opacity: 0 }}>
            {/* Placeholder to maintain layout */}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden py-12 sm:py-16 md:py-20 bg-black">
      {/* Row 1 - Scrolls Left */}
      <div className="mb-6 sm:mb-8 md:mb-10">
        <div
          className="flex gap-4 sm:gap-6 md:gap-8"
          style={{
            transform: `translateX(${row1Offset}px)`,
            willChange: "transform",
          }}
        >
          {row1Cards.map((image, index) => (
            <div
              key={`row1-${index}`}
              className="flex-shrink-0 w-[120px] sm:w-[180px] md:w-[250px] rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              style={{ aspectRatio: "2.5 / 3.5" }}
            >
              <img
                src={image}
                alt={`Card ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 - Scrolls Right */}
      <div>
        <div
          className="flex gap-4 sm:gap-6 md:gap-8"
          style={{
            transform: `translateX(${row2Offset}px)`,
            willChange: "transform",
          }}
        >
          {row2Cards.map((image, index) => (
            <div
              key={`row2-${index}`}
              className="flex-shrink-0 w-[120px] sm:w-[180px] md:w-[250px] rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              style={{ aspectRatio: "2.5 / 3.5" }}
            >
              <img
                src={image}
                alt={`Card ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
