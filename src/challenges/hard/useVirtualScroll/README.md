# useVirtualScroll Hook

## Difficulty: Hard

## Description

A hook for efficiently rendering large lists by only rendering visible items.

## Function Signature

```typescript
interface UseVirtualScrollOptions<T> {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  overscan?: number;
}

interface UseVirtualScrollResult<T> {
  virtualItems: Array<{
    index: number;
    item: T;
    style: React.CSSProperties;
  }>;
  totalHeight: number;
  scrollTop: number;
  setScrollTop: (scrollTop: number) => void;
  containerProps: {
    style: React.CSSProperties;
    onScroll: (e: React.UIEvent<HTMLElement>) => void;
  };
}

function useVirtualScroll<T>(options: UseVirtualScrollOptions<T>): UseVirtualScrollResult<T>
```

## Examples

```typescript
function VirtualList({ items }) {
  const { virtualItems, totalHeight, containerProps } = useVirtualScroll({
    items,
    itemHeight: 50,
    containerHeight: 400,
    overscan: 3,
  });

  return (
    <div {...containerProps}>
      <div style={{ height: totalHeight, position: 'relative' }}>
        {virtualItems.map(({ index, item, style }) => (
          <div key={index} style={style}>
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
```

## Requirements

1. Only render items visible in the viewport
2. Apply absolute positioning for rendered items
3. Support overscan for smooth scrolling
4. Handle scroll events and update visible items

## Run Tests

```bash
npm test -- --testPathPattern=useVirtualScroll
```
