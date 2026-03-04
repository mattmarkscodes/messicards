# AMS Collectibles - Multi-Site Soccer Card Platform

A Next.js 16 application that powers three separate soccer card collection websites from a single codebase.

## 🌐 Websites

This project powers three distinct websites:

- **[messicards.com](https://messicards.com)** - Lionel Messi trading cards
- **[beckhamcards.com](https://beckhamcards.com)** - David Beckham trading cards  
- **[ronaldocards.com](https://ronaldocards.com)** - Cristiano Ronaldo trading cards

Each site shares the same design system and components but displays unique content, branding, and player information.

## 🏗️ Architecture

### Multi-Site Strategy

The project uses a **site configuration-based architecture**:

- **Single Codebase**: All three sites are built from the same code
- **Environment-Based**: Site selection via `NEXT_PUBLIC_SITE_ID` environment variable
- **Shared Components**: Common UI components and design system
- **Site-Specific Content**: Individual configurations for each player/site
- **Independent Deployments**: Each site deploys separately on Netlify

### Project Structure

```
amscollectibles/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout (site-aware)
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles with CSS variables
│
├── components/              # Shared React components
│   ├── layout/             # Header, Footer
│   └── ui/                 # Button, Card, etc.
│
├── config/                 # Site configurations
│   ├── sites/
│   │   ├── messi.ts       # Messi site config
│   │   ├── beckham.ts     # Beckham site config
│   │   └── ronaldo.ts     # Ronaldo site config
│   └── shared.ts          # Shared configuration
│
├── lib/                    # Utilities and helpers
│   ├── site-config.ts     # Site configuration loader
│   ├── types.ts           # TypeScript types
│   └── utils.ts           # Utility functions
│
├── data/                   # Site-specific data
│   ├── messi/
│   ├── beckham/
│   └── ronaldo/
│
└── public/                 # Static assets
    ├── messi/
    ├── beckham/
    └── ronaldo/
```

## 🛠️ Technology Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **React**: 19.2.3
- **TypeScript**: 5.x (strict mode)
- **Styling**: Tailwind CSS v4
- **Fonts**: Geist Sans & Geist Mono
- **Deployment**: Netlify
- **Version Control**: Git/GitHub

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ 
- npm or yarn
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd amscollectibles
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env.local
   ```

4. Set the site ID in `.env.local`:
   ```
   NEXT_PUBLIC_SITE_ID=messi
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

### Testing Different Sites Locally

To test different sites, change the `NEXT_PUBLIC_SITE_ID` in `.env.local`:

```bash
# Test Messi site
NEXT_PUBLIC_SITE_ID=messi npm run dev

# Test Beckham site  
NEXT_PUBLIC_SITE_ID=beckham npm run dev

# Test Ronaldo site
NEXT_PUBLIC_SITE_ID=ronaldo npm run dev
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Site Configuration

Each site has its own configuration file in `config/sites/`:

```typescript
// config/sites/messi.ts
export default {
  id: "messi",
  name: "Messi Cards",
  domain: "messicards.com",
  player: {
    name: "Messi",
    fullName: "Lionel Andrés Messi",
    bio: "...",
    // ...
  },
  theme: {
    primary: "#1E90FF",    // Argentina blue
    secondary: "#87CEEB",  // Sky blue
    accent: "#FFD700",     // Gold
  },
  metadata: {
    title: "Messi Cards - Lionel Messi Trading Card Collection",
    description: "...",
    // ...
  },
  // ...
}
```

## 🌍 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deployment Summary

1. Push code to GitHub
2. Create three Netlify sites from the same repository
3. Set `NEXT_PUBLIC_SITE_ID` environment variable for each:
   - Site 1: `NEXT_PUBLIC_SITE_ID=messi`
   - Site 2: `NEXT_PUBLIC_SITE_ID=beckham`
   - Site 3: `NEXT_PUBLIC_SITE_ID=ronaldo`
4. Configure custom domains
5. Deploy!

## 🔧 Customization

### Adding a New Site

1. Create a new config file: `config/sites/newplayer.ts`
2. Update `lib/types.ts` to include the new site ID
3. Update `lib/site-config.ts` to load the new config
4. Create data directory: `data/newplayer/`
5. Create assets directory: `public/newplayer/`
6. Deploy with `NEXT_PUBLIC_SITE_ID=newplayer`

### Modifying Site Content

Edit the respective configuration file in `config/sites/`:
- Player information
- Theme colors
- Metadata (SEO)
- Navigation items
- Social media links

### Adding Components

Create reusable components in `components/`:
- `components/ui/` - Base UI components
- `components/layout/` - Layout components
- `components/cards/` - Card-specific components

## 📝 Key Features

✅ **Multi-Site Architecture** - One codebase, three websites  
✅ **Type-Safe** - Full TypeScript with strict mode  
✅ **Modern Stack** - Next.js 16, React 19, Tailwind v4  
✅ **SEO Optimized** - Dynamic metadata per site  
✅ **Responsive Design** - Mobile-first approach  
✅ **Dark Mode Ready** - CSS variables for theming  
✅ **Easy Deployment** - Netlify-ready configuration  
✅ **Scalable** - Easy to add more sites  

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test all three sites locally
5. Submit a pull request

## 📄 License

[Add your license here]

## 🆘 Support

For deployment issues, see [DEPLOYMENT.md](./DEPLOYMENT.md)

For questions or issues:
- Check existing documentation
- Review configuration files
- Verify environment variables

---

Built with ⚽ for soccer card collectors worldwide
