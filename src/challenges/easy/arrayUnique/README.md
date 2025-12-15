# Array Unique

## Difficulty: Easy

## Description

Remove duplicate values from an array while preserving the order of first occurrence.

## Function Signature

```typescript
function arrayUnique<T>(array: T[]): T[]
```

## Examples

```typescript
arrayUnique([1, 2, 2, 3, 4, 4, 5]) // [1, 2, 3, 4, 5]
arrayUnique(['a', 'b', 'a', 'c'])  // ['a', 'b', 'c']
arrayUnique([3, 1, 2, 1, 3, 2])   // [3, 1, 2]
```

## Hints

1. Consider using a `Set` for efficient duplicate detection
2. You can use `filter` with `indexOf` for a more manual approach

## Run Tests

```bash
npm test -- --testPathPattern=arrayUnique
```
