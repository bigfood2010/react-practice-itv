# Promise.all Implementation

## Difficulty: Medium

## Description

Recreate the `Promise.all` behavior.

## Function Signature

```typescript
function promiseAll<T>(promises: Promise<T>[]): Promise<T[]>
```

## Examples

```typescript
promiseAll([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3),
]).then(results => console.log(results)); // [1, 2, 3]

promiseAll([
  fetch('/api/users'),
  fetch('/api/posts'),
]).then(([users, posts]) => {
  // both requests completed
});
```

## Requirements

1. Return a promise that resolves with array of all results
2. Preserve order of results (matching input order)
3. Reject immediately if any promise rejects
4. Handle empty array (resolve with empty array)

## Run Tests

```bash
npm test -- --testPathPattern=promiseAll
```
