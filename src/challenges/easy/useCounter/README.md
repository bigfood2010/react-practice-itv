# useCounter Hook

## Difficulty: Easy

## Description

Create a custom React hook that manages a counter with increment, decrement, and reset functionality.

## Function Signature

```typescript
interface UseCounterReturn {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setCount: (value: number) => void;
}

function useCounter(initialValue?: number): UseCounterReturn
```

## Examples

```typescript
function Counter() {
  const { count, increment, decrement, reset } = useCounter(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

## Run Tests

```bash
npm test -- --testPathPattern=useCounter
```
