# Modal Component

## Difficulty: Medium (UI)

## Description

Create a modal/dialog component with overlay.

## Component Props

```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}
```

## Requirements

1. Render overlay when open
2. Close on overlay click (optional)
3. Close on Escape key (optional)
4. Focus trap inside modal
5. Proper ARIA attributes

## Test IDs

- `modal-overlay` - the overlay background
- `modal-content` - the content container

## Run Tests

```bash
npm test -- --testPathPattern=Modal
```
