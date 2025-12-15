# Array Chunk

## Difficulty: Easy

## Description

Implement a function that splits an array into chunks of a specified size.

## Function Signature

```typescript
function arrayChunk<T>(array: T[], size: number): T[][]
```

## Parameters

- `array`: The array to split into chunks
- `size`: The size of each chunk

## Return Value

An array of arrays (chunks) where each chunk has at most `size` elements.

## Examples

```typescript
arrayChunk([1, 2, 3, 4, 5], 2)
// Returns: [[1, 2], [3, 4], [5]]

arrayChunk([1, 2, 3, 4, 5, 6, 7, 8], 3)
// Returns: [[1, 2, 3], [4, 5, 6], [7, 8]]

arrayChunk([1, 2, 3], 1)
// Returns: [[1], [2], [3]]

arrayChunk([1, 2], 5)
// Returns: [[1, 2]]
```

## Hints

1. Consider iterating through the array with a step size equal to the chunk size
2. Use `slice()` to extract portions of the array
3. Handle edge cases like empty arrays or chunk sizes larger than the array

## Run Tests

```bash
npm test -- --testPathPattern=arrayChunk
```
