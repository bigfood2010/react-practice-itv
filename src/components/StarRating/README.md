# Star Rating Component

## Difficulty: Medium (UI)

## Description

Create an interactive star rating component with hover effects.

## Component Props

```typescript
interface StarRatingProps {
  value: number;           // Current rating
  onChange?: (rating: number) => void;
  max?: number;            // Max stars (default: 5)
  size?: number;           // Star size in px
  disabled?: boolean;      // Disable interaction
  readOnly?: boolean;      // Display only
}
```

## Requirements

1. Display correct number of filled/empty stars
2. Show hover preview when hovering
3. Call onChange when star is clicked
4. Support keyboard navigation (Enter to select)
5. Respect disabled and readOnly props

## Test IDs

Use these test IDs for testing:
- `star-rating` - main container
- `star-filled` - filled stars
- `star-hovered` - hovered stars

## Run Tests

```bash
npm test -- --testPathPattern=StarRating
```
