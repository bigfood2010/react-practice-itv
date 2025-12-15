# Promise Queue

## Difficulty: Hard

## Description

Execute promises with a concurrency limit.

## Function Signature

```typescript
interface PromiseQueue {
  add: <T>(task: () => Promise<T>) => Promise<T>;
  size: () => number;
  pending: () => number;
}

function createPromiseQueue(concurrency: number): PromiseQueue
```

## Examples

```typescript
const queue = createPromiseQueue(2);

// These will run in parallel (max 2)
queue.add(() => fetch('/api/1'));
queue.add(() => fetch('/api/2'));
// This will wait for one to complete
queue.add(() => fetch('/api/3'));
```

## Use Cases

- Rate limiting API requests
- Controlled parallel processing
- Resource management

## Run Tests

```bash
npm test -- --testPathPattern=promiseQueue
```
