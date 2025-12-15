# usePrevious Hook

## Difficulty: Medium

## Description

Create a custom React hook that returns the previous value of a state or prop. This is a common pattern used to compare the current value with the previous one, enabling features like detecting changes, animations between states, or undo functionality.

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
      <p>Previous: {prevCount ?? 'None'}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  );
}
// After clicking increment twice:
// Current: 2
// Previous: 1
```

```typescript
function UserProfile({ userId }: { userId: string }) {
  const prevUserId = usePrevious(userId);

  useEffect(() => {
    if (prevUserId !== undefined && prevUserId !== userId) {
      console.log(`User changed from ${prevUserId} to ${userId}`);
    }
  }, [userId, prevUserId]);

  return <div>User: {userId}</div>;
}
```

## Requirements

1. Return `undefined` on the first render (no previous value exists)
2. Return the previous value after subsequent renders
3. Work with any data type (primitives, objects, arrays)
4. Use `useRef` to store the previous value (not useState to avoid extra re-renders)
5. Update the ref after each render using `useEffect`

## Hints

- `useRef` persists values across renders without causing re-renders
- `useEffect` runs after the render is committed to the screen
- The order of operations: render → useEffect runs → ref is updated

## Common Use Cases

- Comparing props/state to detect changes
- Animating between old and new values
- Implementing undo/redo functionality
- Showing "changed from X to Y" notifications
- Optimizing expensive computations by comparing with previous input

## Run Tests

```bash
npm test -- --testPathPattern=usePrevious
```
