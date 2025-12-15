# Compose Functions

## Difficulty: Hard

## Description

Create a function that composes multiple functions together. `compose` executes right-to-left, `pipe` executes left-to-right.

## Function Signatures

```typescript
function compose<T>(...funcs: Array<(arg: T) => T>): (arg: T) => T
function pipe<T>(...funcs: Array<(arg: T) => T>): (arg: T) => T
```

## Examples

```typescript
const add1 = x => x + 1;
const double = x => x * 2;

// compose: right-to-left
compose(add1, double)(5)  // (5 * 2) + 1 = 11

// pipe: left-to-right
pipe(add1, double)(5)     // (5 + 1) * 2 = 12
```

## Use Cases

```typescript
// Data transformation pipeline
const processUser = pipe(
  validateInput,
  sanitizeData,
  formatOutput
);

// Redux-style middleware
const enhancer = compose(
  applyMiddleware(thunk),
  devTools
);
```

## Run Tests

```bash
npm test -- --testPathPattern=compose
```
