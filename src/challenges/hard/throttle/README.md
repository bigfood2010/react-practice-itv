# Throttle Function

## Difficulty: Hard

## Description

Create a throttled version of a function that only executes at most once per specified time period.

## Function Signature

```typescript
function throttle<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void
```

## Examples

```typescript
const throttledFn = throttle((x) => console.log(x), 1000);
throttledFn(1); // logs 1 immediately
throttledFn(2); // ignored (within 1000ms)
throttledFn(3); // queued as trailing call
// after 1000ms, logs 3 (trailing call with last arguments)
```

## Difference from Debounce

- **Debounce**: Waits until idle, then executes once
- **Throttle**: Executes immediately, then ignores calls for the wait period

## Use Cases

- Scroll event handlers
- Resize event handlers
- Rate limiting API calls

## Run Tests

```bash
npm test -- --testPathPattern=throttle
```
