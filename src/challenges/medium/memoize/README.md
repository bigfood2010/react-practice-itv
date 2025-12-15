# Memoize Function

## Difficulty: Medium

## Description

Create a memoized version of a function that caches results based on arguments.

## Function Signature

```typescript
function memoize<T extends (...args: any[]) => any>(func: T): T
```

## Examples

```typescript
const expensiveCalc = memoize((a, b) => {
  console.log('Computing...');
  return a + b;
});

expensiveCalc(1, 2); // logs "Computing...", returns 3
expensiveCalc(1, 2); // returns 3 (cached, no log)
expensiveCalc(2, 3); // logs "Computing...", returns 5
```

## Hints

1. Use a `Map` or object to store cached results
2. Create a cache key from the arguments (e.g., `JSON.stringify(args)`)
3. Consider using a `WeakMap` for object arguments

## Run Tests

```bash
npm test -- --testPathPattern=memoize
```
