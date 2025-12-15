# Deep Equal

## Difficulty: Hard

## Description

Compare two values deeply for equality.

## Function Signature

```typescript
function deepEqual(a: any, b: any): boolean
```

## Examples

```typescript
deepEqual({ a: { b: 1 } }, { a: { b: 1 } }) // true
deepEqual([1, 2, 3], [1, 2, 3]) // true
deepEqual({ a: 1 }, { a: 2 }) // false
deepEqual(new Date('2024'), new Date('2024')) // true
```

## Requirements

1. Compare primitives by value
2. Compare objects/arrays recursively
3. Handle special cases: `NaN`, `Date`, `RegExp`
4. Handle different types returning false

## Run Tests

```bash
npm test -- --testPathPattern=deepEqual
```
