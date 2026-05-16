# Card Grid View Implementation

## Overview
Added a grid view that displays all cards (front images only) in a responsive grid layout, positioned between the navigation pills and the narrative sections. Clicking on any card smoothly scrolls to that card's detailed view in its respective section.

## Files Created/Modified

### New Component: `components/ui/CardGridView.tsx`
- **Purpose**: Displays all cards in a responsive grid
- **Features**:
  - Responsive grid (2-6 columns based on screen size)
  - Shows only front card images
  - Hover effects with "View Details" overlay
  - Card title appears on hover
  - Smooth scroll to detailed card section on click
  - Site-aware theming using `getSiteConfig()`

### Modified: `app/page.tsx`
- **Changes**:
  1. Added import for `CardGridView` component
  2. Created `gridCards` array by flattening all section cards with metadata
  3. Added grid view render before narrative sections
  4. Added unique IDs to each card (`card-${sectionId}-${cardIndex}`) for scroll targets

## How It Works

### Data Flow
```
Card Data (by section) 
  ↓
Flattened to gridCards array with section metadata
  ↓
CardGridView component
  ↓
User clicks card
  ↓
Smooth scroll to detailed card view
```

### Grid Cards Structure
Each card in the grid includes:
```typescript
{
  ...cardData,          // Original card data
  sectionId: string,    // Which section it belongs to
  cardIndex: number     // Index within that section
}
```

### Scroll Targeting
- Grid cards link to: `card-${sectionId}-${cardIndex}`
- Detailed cards have ID: `card-${sectionId}-${cardIndex}`
- Uses smooth scroll behavior for better UX

## Responsive Design

The grid adapts to different screen sizes:
- **Mobile (< 640px)**: 2 columns
- **Small (640-768px)**: 3 columns  
- **Medium (768-1024px)**: 4 columns
- **Large (1024-1280px)**: 5 columns
- **XL (> 1280px)**: 5 columns

## Styling Features

### Hover Effects
- Image scales up slightly (105%)
- Dark overlay appears (40% opacity)
- "View Details" button fades in
- Card title slides up from bottom

### Theming
- Section title uses site primary color
- "View Details" button uses site primary color
- Focus ring uses site primary color
- Maintains site-specific branding

## Future Enhancements

Potential improvements:
1. Filter cards by section
2. Search functionality
3. Sort options (date, tier, etc.)
4. Animation on initial load
5. Virtual scrolling for large collections
6. Card preview on hover (show back)

## Usage Example

The grid view appears for Messi narrative cards and for the Verde collection. On narrative sites, clicking a grid card scrolls to the detailed card. On Verde, clicking a grid card opens the lightbox directly.

## Testing

To test locally:
```bash
# Set site ID
export NEXT_PUBLIC_SITE_ID=messi

# Run development server
npm run dev

# View at http://localhost:3000
# Grid should appear after navigation pills
# Click any card to scroll to its details
```

## Notes

- Active sites are Messi, Verde, and the in-progress Dele Alli site
- Beckham and Ronaldo are retired legacy scaffolds and are not current deployment targets
- Verde uses the `allCards` array and opens cards in the lightbox from the grid
- Grid view is client-side rendered for scroll functionality
- Images use Next.js Image component for optimization
- Responsive sizing ensures good performance across devices
