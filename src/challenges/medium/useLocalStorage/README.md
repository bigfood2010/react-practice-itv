# useLocalStorage Hook

## Difficulty: Medium

## Description

Create a custom React hook that syncs state with localStorage.

## Function Signature

```typescript
function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void]
```

## Examples

```typescript
function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme('dark')}>Dark Mode</button>
      <button onClick={() => setTheme((prev) => prev === 'light' ? 'dark' : 'light')}>
        Toggle
      </button>
    </div>
  );
}
```

## Requirements

1. Read initial value from localStorage if available
2. Fallback to initialValue if localStorage is empty
3. Update localStorage when value changes
4. Support functional updates like `useState`
5. Handle JSON serialization/deserialization

## Run Tests

```bash
npm test -- --testPathPattern=useLocalStorage
```
