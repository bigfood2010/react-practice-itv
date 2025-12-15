# Find Max and Min

## Difficulty: Easy

## Description

Find the maximum and minimum values in an array of numbers.

## Function Signature

```typescript
interface MaxMinResult {
  max: number;
  min: number;
}

function findMaxMin(array: number[]): MaxMinResult
```

## Examples

```typescript
findMaxMin([1, 5, 3, 9, 2]) // { max: 9, min: 1 }
findMaxMin([-5, 0, 5])       // { max: 5, min: -5 }
```

## Requirements

- Should throw an error for empty arrays

## Run Tests

```bash
npm test -- --testPathPattern=findMaxMin
```
