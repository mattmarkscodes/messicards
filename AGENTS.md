# AGENTS.md - AI Agent Context Guide

This document provides comprehensive context for AI agents working on this project. It explains the architecture, design decisions, and how to work with the multi-site system.

## 🎯 Project Overview

**AMS Collectibles** is a Next.js 16 application that powers **three active soccer card collection websites** from a **single codebase**:

1. **messicards.com** - Lionel Messi trading cards
2. **verdecards.com** - Austin FC / Owen Wolff trading cards
3. **delecards.com** - Dele Alli trading cards

Beckham and Ronaldo scaffolding still exists in the repository from an earlier phase, but those sites are retired and are not current deployment targets.

### Core Concept
One codebase → Three websites with different content, branding, and domains

## 🏗️ Architecture Deep Dive

### Multi-Site Strategy

The project uses an **environment-based site configuration system**:

```
NEXT_PUBLIC_SITE_ID → Site Config → Components → Rendered Site
```

**How it works:**
1. Environment variable `NEXT_PUBLIC_SITE_ID` is set (active values: `messi`, `verde`, `delealli`)
2. `lib/site-config.ts` loads the appropriate configuration from `config/sites/`
3. Components call `getSiteConfig()` to access site-specific data
4. React components render with site-specific content, colors, and metadata

### Key Design Decisions

#### Why Environment Variables?
- **Simplicity**: Single variable controls entire site configuration
- **Build-time**: Configuration is determined at build time for optimal performance
- **Netlify-friendly**: Easy to set different values per deployment
- **Type-safe**: TypeScript ensures valid site IDs

#### Why Not Subdomain/Path Routing?
- **Separate domains**: Each site has its own domain (messicards.com, etc.)
- **Independent deployments**: Each site can be deployed/scaled independently
- **Simpler architecture**: No complex routing logic needed
- **Better SEO**: Each site is a separate entity with its own domain authority

#### Why Shared Components?
- **DRY principle**: Write once, use across all sites
- **Consistency**: Ensures uniform UX across all sites
- **Maintainability**: Bug fixes and features apply to all sites
- **Scalability**: Easy to add new sites without duplicating code

## 📁 Project Structure Explained

```
amscollectibles/
├── app/                         # Next.js App Router
│   ├── layout.tsx               # Root layout - SITE-AWARE
│   │                            # - Loads site config
│   │                            # - Injects CSS variables for theming
│   │                            # - Sets dynamic metadata
│   │                            # - Wraps with Header/Footer
│   ├── page.tsx                 # Home page - SITE-AWARE
│   │                            # - Displays player info
│   │                            # - Shows site-specific content
│   └── globals.css              # Global styles with CSS variables
│
├── components/                   # Shared React components
│   ├── layout/
│   │   ├── Header.tsx           # Site-aware header
│   │   │                        # - Displays site name with theme color
│   │   │                        # - Renders navigation from config
│   │   └── Footer.tsx           # Site-aware footer
│   │                            # - Shows player info
│   │                            # - Links to social media
│   │                            # - Displays copyright with site name
│   └── ui/
│       ├── Button.tsx           # Reusable button component
│       └── Card.tsx             # Reusable card component
│
├── config/                       # Site configurations
│   ├── sites/
│   │   ├── messi.ts             # Messi site configuration
│   │   ├── verde.ts             # Verde site configuration
│   │   ├── delealli.ts          # Dele site configuration
│   │   ├── beckham.ts           # Retired legacy configuration
│   │   └── ronaldo.ts           # Retired legacy configuration
│   │                            # Each contains:
│   │                            # - Player info (name, bio, achievements)
│   │                            # - Theme colors (primary, secondary, accent)
│   │                            # - Metadata (title, description, keywords)
│   │                            # - Navigation structure
│   │                            # - Social media links
│   └── shared.ts                # Shared configuration
│                                # - Common navigation items
│                                # - Default theme values
│
├── lib/                          # Utilities and helpers
│   ├── site-config.ts           # **CRITICAL FILE**
│   │                            # - getSiteConfig(): Returns current site config
│   │                            # - getSiteId(): Returns current site ID
│   │                            # - Reads NEXT_PUBLIC_SITE_ID env var
│   │                            # - Defaults to 'messi' if not set
│   ├── types.ts                 # TypeScript interfaces
│   │                            # - SiteConfig: Main config interface
│   │                            # - PlayerInfo, ThemeConfig, etc.
│   └── utils.ts                 # Utility functions
│                                # - cn(): Merge Tailwind classes
│                                # - formatDate(), truncate()
│
├── data/                        # Site-specific data
│   ├── messi/                   # Messi-specific data files
│   ├── verde/                   # Verde-specific data files
│   ├── delealli/                # Dele-specific data placeholder
│   ├── beckham/                 # Retired legacy data
│   └── ronaldo/                 # Retired legacy data
│
└── public/                      # Static assets
    ├── messi/                   # Messi-specific images/assets
    ├── verde/                   # Verde-specific images/assets
    ├── delealli/                # Dele-specific asset placeholder
    ├── beckham/                 # Retired legacy asset placeholder
    └── ronaldo/                 # Retired legacy asset placeholder
```

## 🔑 Critical Files for AI Agents

### 1. `lib/site-config.ts` - The Heart of the System
```typescript
export function getSiteConfig(): SiteConfig {
  const siteId = (process.env.NEXT_PUBLIC_SITE_ID || "messi") as
    | "messi"
    | "verde"
    | "delealli"
    | "beckham"
    | "ronaldo";

  const configs = {
    messi: messiConfig,
    verde: verdeConfig,
    delealli: deleAlliConfig,
    beckham: beckhamConfig, // retired legacy
    ronaldo: ronaldoConfig, // retired legacy
  };
  return configs[siteId];
}
```

**When to modify:**
- Adding a new site
- Changing default site
- Adding new configuration options

### 2. `lib/types.ts` - Type Definitions
**When to modify:**
- Adding new fields to site configuration
- Creating new data structures
- Extending existing interfaces

### 3. `config/sites/*.ts` - Site Configurations
**When to modify:**
- Updating player information
- Changing theme colors
- Modifying metadata for SEO
- Updating navigation or social links

### 4. `app/layout.tsx` - Root Layout
**Important features:**
- Injects CSS variables for theming
- Generates dynamic metadata
- Wraps all pages with Header/Footer

**When to modify:**
- Adding global layout changes
- Modifying theme injection
- Updating metadata generation

## 🎨 Theming System

### How Theming Works

1. **Configuration**: Each site config defines theme colors
   ```typescript
   theme: {
     primary: "#1E90FF",    // Argentina blue
     secondary: "#87CEEB",  // Sky blue
     accent: "#FFD700",     // Gold
   }
   ```

2. **Injection**: `layout.tsx` injects CSS variables
   ```tsx
   <style>{`
     :root {
       --color-primary: ${siteConfig.theme.primary};
       --color-secondary: ${siteConfig.theme.secondary};
       --color-accent: ${siteConfig.theme.accent};
     }
   `}</style>
   ```

3. **Usage**: Components use CSS variables or inline styles
   ```tsx
   <span style={{ color: siteConfig.theme.primary }}>
     {siteConfig.name}
   </span>
   ```

### Adding New Theme Colors

1. Add to `ThemeConfig` interface in `lib/types.ts`
2. Add to each site config in `config/sites/*.ts`
3. Inject in `app/layout.tsx`
4. Add to `app/globals.css` theme definition
5. Use in components

## 🚀 Development Workflows

### Testing Different Sites Locally

```bash
# Method 1: Edit .env.local
echo "NEXT_PUBLIC_SITE_ID=verde" > .env.local
npm run dev

# Method 2: Inline environment variable
NEXT_PUBLIC_SITE_ID=delealli npm run dev

# Method 3: Test all sites
NEXT_PUBLIC_SITE_ID=messi npm run build
NEXT_PUBLIC_SITE_ID=verde npm run build
NEXT_PUBLIC_SITE_ID=delealli npm run build
```

### Adding a New Site

**Step-by-step process:**

1. **Create configuration file**
   ```bash
   # Create config/sites/neymar.ts
   ```
   ```typescript
   import { SiteConfig } from "@/lib/types";
   import { sharedNavigation, sharedThemeDefaults } from "../shared";
   
   const neymarConfig: SiteConfig = {
     id: "neymar",
     name: "Neymar Cards",
     // ... rest of config
   };
   
   export default neymarConfig;
   ```

2. **Update TypeScript types**
   ```typescript
   // lib/types.ts
   export interface SiteConfig {
     id: 'messi' | 'verde' | 'delealli' | 'neymar'; // Add 'neymar'
     // ...
   }
   ```

3. **Update site config loader**
   ```typescript
   // lib/site-config.ts
   import neymarConfig from "@/config/sites/neymar";
   
   export function getSiteConfig(): SiteConfig {
     const siteId = (process.env.NEXT_PUBLIC_SITE_ID || "messi") as
       | "messi" | "verde" | "delealli" | "neymar"; // Add 'neymar'
     
     const configs = {
       messi: messiConfig,
       verde: verdeConfig,
       delealli: deleAlliConfig,
       beckham: beckhamConfig, // retired legacy
       ronaldo: ronaldoConfig, // retired legacy
       neymar: neymarConfig, // Add neymar
     };
     
     return configs[siteId];
   }
   ```

4. **Create data and asset directories**
   ```bash
   mkdir -p data/neymar
   mkdir -p public/neymar
   ```

5. **Test locally**
   ```bash
   NEXT_PUBLIC_SITE_ID=neymar npm run dev
   ```

6. **Deploy to Netlify**
   - Create new Netlify site
   - Set `NEXT_PUBLIC_SITE_ID=neymar`
   - Configure domain

### Adding New Pages

**Example: Adding a Collection page**

1. **Create page file**
   ```bash
   # Create app/collection/page.tsx
   ```

2. **Make it site-aware**
   ```typescript
   import { getSiteConfig } from "@/lib/site-config";
   
   export default function CollectionPage() {
     const siteConfig = getSiteConfig();
     
     return (
       <div>
         <h1>{siteConfig.player.name} Collection</h1>
         {/* Site-specific content */}
       </div>
     );
   }
   ```

3. **Add to navigation** (if needed)
   ```typescript
   // config/shared.ts
   export const sharedNavigation: NavigationItem[] = [
     { label: "Home", href: "/" },
     { label: "Collection", href: "/collection" }, // Add this
     // ...
   ];
   ```

### Adding New Components

**Best practices:**

1. **Shared components** go in `components/`
   - Use `getSiteConfig()` for site-specific data
   - Accept props for customization
   - Use TypeScript for type safety

2. **Site-specific components** go in `components/[siteName]/`
   - Only if truly unique to one site
   - Consider making it configurable instead

**Example: Site-aware component**
```typescript
"use client";

import { getSiteConfig } from "@/lib/site-config";

export function PlayerBanner() {
  const siteConfig = getSiteConfig();
  
  return (
    <div style={{ backgroundColor: siteConfig.theme.primary }}>
      <h2>{siteConfig.player.fullName}</h2>
      <p>{siteConfig.player.bio}</p>
    </div>
  );
}
```

## 🔍 Common Tasks for AI Agents

### Task: Update Player Information
**Files to modify:**
- `config/sites/[player].ts` - Update player object

### Task: Change Site Colors
**Files to modify:**
- `config/sites/[player].ts` - Update theme object

### Task: Add New Navigation Item
**Files to modify:**
- `config/shared.ts` - Add to sharedNavigation array
- Create corresponding page in `app/`

### Task: Modify SEO Metadata
**Files to modify:**
- `config/sites/[player].ts` - Update metadata object

### Task: Add New Configuration Field
**Files to modify:**
1. `lib/types.ts` - Add to interface
2. `config/sites/*.ts` - Add to all site configs
3. Components - Use the new field

### Task: Create New Shared Component
**Steps:**
1. Create file in `components/ui/` or `components/layout/`
2. Import `getSiteConfig` if site-aware
3. Use TypeScript for props
4. Export component
5. Import and use in pages

## 🐛 Troubleshooting Guide

### Issue: Site shows wrong content
**Diagnosis:**
- Check `NEXT_PUBLIC_SITE_ID` environment variable
- Verify it's set correctly in Netlify or `.env.local`
- Restart dev server after changing `.env.local`

**Solution:**
```bash
# Check current value
echo $NEXT_PUBLIC_SITE_ID

# Set correct value
export NEXT_PUBLIC_SITE_ID=messi
npm run dev
```

### Issue: TypeScript errors after adding new site
**Diagnosis:**
- Type definitions not updated
- Site ID not added to union type

**Solution:**
1. Update `lib/types.ts` - Add site ID to union
2. Update `lib/site-config.ts` - Add to type assertions
3. Restart TypeScript server

### Issue: Theme colors not applying
**Diagnosis:**
- CSS variables not injected
- Component not using theme colors

**Solution:**
1. Check `app/layout.tsx` - Verify CSS injection
2. Check component - Use `siteConfig.theme.primary` or CSS variables
3. Clear `.next` cache: `rm -rf .next && npm run dev`

### Issue: Build fails for specific site
**Diagnosis:**
- Configuration error in site config
- Missing required fields

**Solution:**
1. Test build: `NEXT_PUBLIC_SITE_ID=messi npm run build`
2. Check error message
3. Verify all required fields in config
4. Check TypeScript errors

## 📊 Data Flow Diagram

```
Environment Variable (NEXT_PUBLIC_SITE_ID)
           ↓
    getSiteConfig()
           ↓
    Site Configuration Object
           ↓
    ┌──────┴──────┐
    ↓             ↓
Components    Metadata
    ↓             ↓
Rendered      SEO Tags
  Site
```

## 🎯 AI Agent Guidelines

### When Making Changes

1. **Understand the scope**: Is this change for one site or all sites?
2. **Check types**: Update TypeScript interfaces if adding new fields
3. **Test all sites**: Changes should work across all three sites
4. **Maintain consistency**: Follow existing patterns and conventions
5. **Update documentation**: Modify this file if architecture changes

### Code Patterns to Follow

**✅ Good: Site-aware component**
```typescript
"use client";
import { getSiteConfig } from "@/lib/site-config";

export function MyComponent() {
  const siteConfig = getSiteConfig();
  return <div>{siteConfig.name}</div>;
}
```

**❌ Bad: Hardcoded site-specific logic**
```typescript
export function MyComponent() {
  const siteName = process.env.NEXT_PUBLIC_SITE_ID === "messi" 
    ? "Messi Cards" 
    : "Other Cards";
  return <div>{siteName}</div>;
}
```

**✅ Good: Configuration-driven**
```typescript
// Add to config
social: {
  twitter: "https://twitter.com/leomessi",
}

// Use in component
<a href={siteConfig.social.twitter}>Twitter</a>
```

**❌ Bad: Conditional logic**
```typescript
const twitterUrl = siteId === "messi" 
  ? "https://twitter.com/leomessi"
  : siteId === "verde"
  ? "https://twitter.com/AustinFC"
  : "https://twitter.com/dele_official";
```

### Questions to Ask Before Coding

1. **Is this site-specific or shared?**
   - Site-specific → Add to config
   - Shared → Create reusable component

2. **Does this need to be configurable?**
   - Yes → Add to site config
   - No → Hardcode in component

3. **Will this work for all active sites?**
   - Test with different `NEXT_PUBLIC_SITE_ID` values

4. **Does this affect types?**
   - Update `lib/types.ts` first

5. **Is there existing code I can follow?**
   - Check similar components/pages

## 🚀 Deployment Context

### Netlify Setup
- **Three active separate sites** from one repository
- Each site has different `NEXT_PUBLIC_SITE_ID`
- Automatic deployments on git push
- Each site has its own domain

### Environment Variables
- **Development**: Set in `.env.local`
- **Production**: Set in Netlify UI per site
- **Required**: `NEXT_PUBLIC_SITE_ID`
- **Optional**: Add more as needed

### Build Process
```bash
npm run build
# Reads NEXT_PUBLIC_SITE_ID
# Loads appropriate config
# Generates static pages
# Outputs to .next/
```

## 📚 Additional Resources

- **README.md** - User-facing documentation
- **DEPLOYMENT.md** - Deployment instructions
- **PROJECT_SUMMARY.md** - Implementation summary
- **Next.js Docs** - https://nextjs.org/docs
- **Tailwind CSS v4** - https://tailwindcss.com/docs

## 🎓 Learning the Codebase

**For new AI agents:**

1. **Start here**: Read this file completely
2. **Explore configs**: Look at `config/sites/*.ts`
3. **Understand types**: Review `lib/types.ts`
4. **Check components**: See how `getSiteConfig()` is used
5. **Test locally**: Run with different site IDs
6. **Read docs**: Check README.md and DEPLOYMENT.md

**Key concepts to understand:**
- Environment-based configuration
- Shared component architecture
- TypeScript type safety
- CSS variable theming
- Next.js App Router
- Static site generation

---

**Last Updated**: May 16, 2026
**Version**: 1.0
**Maintainer**: Development Team

This document should be updated whenever significant architectural changes are made to the project.
