# Flatten Array

## Difficulty: Medium

## Description

Flatten a nested array to a specified depth.

## Function Signature

```typescript
function flattenArray<T>(array: any[], depth?: number): T[]
```

## Examples

```typescript
flattenArray([1, [2, [3, [4]]]], 1)        // [1, 2, [3, [4]]]
flattenArray([1, [2, [3, [4]]]], 2)        // [1, 2, 3, [4]]
flattenArray([1, [2, [3, [4]]]], Infinity) // [1, 2, 3, 4]
```

## Hints

1. Use recursion with a depth counter
2. Check if element is an array with `Array.isArray()`
3. Consider using `reduce` and spread operator

## Run Tests

```bash
npm test -- --testPathPattern=flattenArray
```
