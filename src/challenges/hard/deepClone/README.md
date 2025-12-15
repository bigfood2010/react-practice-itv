# Deep Clone Object

## Difficulty: Hard

## Description

Create a deep clone of an object, handling circular references.

## Function Signature

```typescript
function deepClone<T>(obj: T): T
```

## Examples

```typescript
const obj = { a: 1, b: { c: 2 } };
const clone = deepClone(obj);
clone.b.c = 3;
console.log(obj.b.c); // Still 2

// Circular reference
const circular = { name: 'test' };
circular.self = circular;
const cloned = deepClone(circular);
console.log(cloned.self === cloned); // true
```

## Requirements

1. Clone nested objects and arrays
2. Handle circular references
3. Clone special objects: Date, RegExp, Map, Set
4. Preserve the prototype chain (optional advanced)

## Hints

1. Use a `WeakMap` to track cloned objects for circular reference detection
2. Check `typeof` and `constructor` to handle different types
3. Recursively clone nested structures

## Run Tests

```bash
npm test -- --testPathPattern=deepClone
```
