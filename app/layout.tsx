import type { Metadata } from "next";
import { Geist, Geist_Mono, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { getSiteConfig } from "@/lib/site-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pinyonScript = Pinyon_Script({
  weight: "400",
  variable: "--font-pinyon-script",
  subsets: ["latin"],
});

// Generate metadata based on site configuration
export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = getSiteConfig();
  
  return {
    title: siteConfig.metadata.title,
    description: siteConfig.metadata.description,
    keywords: siteConfig.metadata.keywords,
    openGraph: {
      title: siteConfig.metadata.title,
      description: siteConfig.metadata.description,
      images: [siteConfig.metadata.ogImage],
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.metadata.title,
      description: siteConfig.metadata.description,
      images: [siteConfig.metadata.ogImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteConfig = getSiteConfig();
  
  return (
    <html lang="en">
      <head>
        <style>{`
          :root {
            --color-primary: ${siteConfig.theme.primary};
            --color-secondary: ${siteConfig.theme.secondary};
            --color-accent: ${siteConfig.theme.accent};
            --background: ${siteConfig.theme.background};
            --foreground: ${siteConfig.theme.foreground};
          }
        `}</style>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pinyonScript.variable} antialiased flex min-h-screen flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
