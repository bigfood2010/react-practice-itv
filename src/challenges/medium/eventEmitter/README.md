# Event Emitter

## Difficulty: Medium

## Description

Implement a simple event emitter (pub/sub pattern).

## Function Signature

```typescript
interface EventEmitter {
  on: (event: string, callback: (...args: any[]) => void) => () => void;
  emit: (event: string, ...args: any[]) => void;
  off: (event: string, callback: (...args: any[]) => void) => void;
  once: (event: string, callback: (...args: any[]) => void) => () => void;
}

function createEventEmitter(): EventEmitter
```

## Examples

```typescript
const emitter = createEventEmitter();

// Subscribe
const unsubscribe = emitter.on('message', (data) => {
  console.log('Received:', data);
});

// Emit
emitter.emit('message', { text: 'Hello!' });

// Unsubscribe
unsubscribe();

// Once - only fires once
emitter.once('load', () => console.log('Loaded!'));
```

## Run Tests

```bash
npm test -- --testPathPattern=eventEmitter
```
