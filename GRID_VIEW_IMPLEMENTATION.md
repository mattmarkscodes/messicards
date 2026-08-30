# Card Grid View Implementation

## Overview

The Messi collection includes a grid view that displays all card fronts in a responsive layout between the navigation pills and narrative sections. Clicking a grid card smoothly scrolls to that card's detailed view.

## Files

### `components/ui/CardGridView.tsx`

- Displays all cards in a responsive grid.
- Shows front card images.
- Adds hover effects with a "View Details" overlay.
- Shows the card title on hover.
- Smooth-scrolls to the detailed card section on click.
- Uses `getSiteConfig()` for Messi theme color.

### `app/page.tsx`

- Imports `CardGridView`.
- Flattens Messi section cards into `gridCards`.
- Renders the grid before narrative sections.
- Adds unique IDs to each detailed card: `card-${sectionId}-${cardIndex}`.

## Data Flow

```text
Messi card data by section
  -> flattened gridCards array with section metadata
  -> CardGridView
  -> user clicks card
  -> smooth scroll to detailed card view
```

## Responsive Design

- Mobile: 2 columns
- Small: 3 columns
- Medium: 4 columns
- Large: 5 columns
- XL: 5 columns

## Styling

- Image scales slightly on hover.
- Dark hover overlay appears.
- "View Details" fades in.
- Card title slides up from the bottom.
- Theme color comes from `config/sites/messi.ts`.

## Testing

```bash
npm run dev
```

Open `http://localhost:3000`, confirm the grid appears after the navigation pills, and click a card to scroll to its details.
