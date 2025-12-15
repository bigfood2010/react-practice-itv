# Debounce Function

## Difficulty: Medium

## Description

Create a debounced version of a function that delays execution until after a specified wait time has elapsed since the last call.

## Function Signature

```typescript
function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void
```

## Examples

```typescript
const debouncedFn = debounce((x) => console.log(x), 1000);
debouncedFn(1);
debouncedFn(2);
debouncedFn(3);
// Only logs 3 after 1000ms

// Common use case: search input
const searchApi = debounce((query) => fetch(`/api/search?q=${query}`), 300);
```

## Use Cases

- Search input (wait for user to stop typing)
- Window resize handlers
- Button click handlers (prevent double-clicks)

## Hints

1. Use `setTimeout` and `clearTimeout`
2. Store the timeout ID in a closure
3. Always clear the previous timeout before setting a new one

## Run Tests

```bash
npm test -- --testPathPattern=debounce
```
