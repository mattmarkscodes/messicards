import type { SiteConfig } from "@/lib/types";

/**
 * Preserved navigation pills, currently omitted from the homepage.
 * To restore, import NavigationPills in app/page.tsx and render
 * <NavigationPills siteConfig={siteConfig} /> below the hero description.
 */
export function NavigationPills({ siteConfig }: { siteConfig: SiteConfig }) {
  return (
    <>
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
    </>
  );
}
