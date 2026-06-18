# AGENTS.md - AI Agent Context Guide

This document provides comprehensive context for AI agents working on this project. It explains the architecture, design decisions, and how to work with the multi-site system.

## 🎯 Project Overview

**AMS Collectibles** is a Next.js 16 application that powers **three active soccer card collection websites** from a **single codebase**:

1. **messicards.com** - Lionel Messi trading cards
2. **verdecards.com** - Austin FC / Owen Wolff trading cards
3. **delecards.com** - Dele Alli trading cards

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
│   │                            # - Shows site-specific content
│   └── globals.css              # Global styles with CSS variables
│
├── components/                   # Shared React components
│   ├── layout/
│   │   ├── Header.tsx           # Empty layout shell
│   │   └── Footer.tsx           # Empty layout shell
│   └── ui/
│       ├── CardGridView.tsx      # Responsive collection grid
│       ├── CardItem.tsx          # Detailed card display
│       └── Lightbox.tsx          # Full-size image viewer
│
├── config/                       # Site configurations
│   ├── sites/
│   │   ├── messi.ts             # Messi site configuration
│   │   ├── verde.ts             # Verde site configuration
│   │   └── delealli.ts          # Dele site configuration
│   │                            # Each contains:
│   │                            # - Site name and section titles
│   │                            # - Theme colors used by the rendered site
│   │                            # - Metadata (title, description, keywords)
│   └── shared.ts                # Shared configuration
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
│   │                            # - ThemeConfig, CardData, etc.
│   └── utils.ts                 # Utility functions
│                                # - cn(): Merge Tailwind classes
│                                # - formatDate(), truncate()
│
├── data/                        # Site-specific data
│   ├── messi/                   # Messi-specific data files
│   ├── verde/                   # Verde-specific data files
│   └── delealli/                # Dele-specific data placeholder
│
└── public/                      # Static assets
    ├── messi/                   # Messi-specific images/assets
    ├── verde/                   # Verde-specific images/assets
    └── delealli/                # Dele-specific asset placeholder
```

## 🔑 Critical Files for AI Agents

### 1. `lib/site-config.ts` - The Heart of the System
```typescript
export function getSiteConfig(): SiteConfig {
  return configs[getSiteId()];
}
```

`getSiteId()` validates the environment value and throws for anything other
than `messi`, `verde`, or `delealli`.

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
- Changing theme colors
- Modifying metadata for SEO
- Updating narrative section titles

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
     background: "#ffffff",
     foreground: "#171717",
   }
   ```

2. **Injection**: `layout.tsx` injects CSS variables
   ```tsx
   <style>{`
     :root {
       --color-primary: ${siteConfig.theme.primary};
       --background: ${siteConfig.theme.background};
       --foreground: ${siteConfig.theme.foreground};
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

Only add a color when a rendered component needs it:

1. Add it to `ThemeConfig` in `lib/types.ts`
2. Add it to each site config
3. Inject or consume it where it is rendered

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
   # Create config/sites/newsite.ts
   ```
   ```typescript
   import { SiteConfig } from "@/lib/types";
   import { sharedThemeDefaults } from "../shared";
   
   const newSiteConfig: SiteConfig = {
     id: "newsite",
     name: "New Site Cards",
     // ... rest of config
   };
   
   export default newSiteConfig;
   ```

2. **Update TypeScript types**
   ```typescript
   // lib/types.ts
   export type SiteId = "messi" | "verde" | "delealli" | "newsite";
   ```

3. **Update site config loader**
   ```typescript
   // lib/site-config.ts
   import newSiteConfig from "@/config/sites/newsite";
   
   const configs = {
     messi: messiConfig,
     verde: verdeConfig,
     delealli: deleAlliConfig,
     newsite: newSiteConfig,
   } satisfies Record<SiteId, SiteConfig>;
   ```

4. **Create data and asset directories**
   ```bash
   mkdir -p data/newsite
   mkdir -p public/newsite
   ```

5. **Test locally**
   ```bash
   NEXT_PUBLIC_SITE_ID=newsite npm run dev
   ```

6. **Deploy to Netlify**
   - Create new Netlify site
   - Set `NEXT_PUBLIC_SITE_ID=newsite`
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
        <h1>{siteConfig.name}</h1>
        {/* Site-specific content */}
      </div>
    );
   }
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

export function SiteBanner() {
  const siteConfig = getSiteConfig();
  
  return (
    <div style={{ backgroundColor: siteConfig.theme.primary }}>
      <h2>{siteConfig.name}</h2>
    </div>
  );
}
```

## 🔍 Common Tasks for AI Agents

### Task: Change Site Colors
**Files to modify:**
- `config/sites/[player].ts` - Update theme object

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

**❌ Bad: Conditional logic**
```typescript
const heading = siteId === "messi"
  ? "The Messi Card Collection"
  : siteId === "verde"
  ? "The Verde Card Collection"
  : "Dele Alli Card Collection";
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
