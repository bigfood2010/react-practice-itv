# Curry Function

## Difficulty: Hard

## Description

Implement function currying - transform a function so it can be called with arguments one at a time.

## Function Signature

```typescript
function curry<T extends (...args: any[]) => any>(func: T): any
```

## Examples

```typescript
const add = (a, b, c) => a + b + c;
const curriedAdd = curry(add);

curriedAdd(1)(2)(3)  // 6
curriedAdd(1, 2)(3)  // 6
curriedAdd(1)(2, 3)  // 6
curriedAdd(1, 2, 3)  // 6

// Partial application
const add5 = curriedAdd(5);
add5(3)(2)  // 10
```

## Requirements

1. Support calling with single arguments: `f(a)(b)(c)`
2. Support calling with multiple arguments: `f(a, b)(c)`
3. Allow reusing partially applied functions

## Run Tests

```bash
npm test -- --testPathPattern=curry
```
