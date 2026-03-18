"use client";

import { getSiteConfig } from "@/lib/site-config";

interface SmoothScrollNavProps {
  sections: Array<{
    id: string;
    label: string;
  }>;
}

export function SmoothScrollNav({ sections }: SmoothScrollNavProps) {
  const siteConfig = getSiteConfig();

  const smoothScrollTo = (targetId: string) => {
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    const startPosition = window.pageYOffset;
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1200; // 1.2 seconds - nice and slow
    let startTime: number | null = null;

    // Easing function for smooth acceleration and deceleration
    const easeInOutCubic = (t: number): number => {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = easeInOutCubic(progress);

      window.scrollTo(0, startPosition + distance * ease);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    smoothScrollTo(targetId);
  };

  return (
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
      <nav className="mt-24 sm:mt-32 md:mt-40 lg:mt-48 flex flex-wrap justify-center gap-2 sm:gap-3">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={(e) => handleClick(e, section.id)}
            className={`nav-pill-${siteConfig.id} px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full border-2 text-xs sm:text-sm font-medium transition-all`}
          >
            {section.label}
          </a>
        ))}
      </nav>
    </>
  );
}
