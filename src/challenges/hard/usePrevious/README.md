# usePrevious Hook

## Difficulty: Hard

## Description

Create a hook that returns the previous value of a variable.

## Function Signature

```typescript
function usePrevious<T>(value: T): T | undefined
```

## Examples

```typescript
function Counter() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCount}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

## Requirements

1. Return `undefined` on first render
2. Return the previous value after updates
3. Use `useRef` to store the previous value
4. Update the ref after each render

## Run Tests

```bash
npm test -- --testPathPattern=usePrevious
```
