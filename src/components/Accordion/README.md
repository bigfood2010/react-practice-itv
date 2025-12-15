# Accordion Component

## Difficulty: Medium (UI)

## Description

Create an expandable/collapsible accordion component.

## Component Props

```typescript
interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;   // Allow multiple open
  defaultOpenIds?: string[]; // Initially open sections
}
```

## Requirements

1. Show/hide content on header click
2. Support single or multiple open modes
3. Proper ARIA attributes for accessibility
4. Keyboard navigation (Enter to toggle)

## Run Tests

```bash
npm test -- --testPathPattern=Accordion
```
