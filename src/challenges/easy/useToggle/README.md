# useToggle Hook

## Difficulty: Easy

## Description

Create a custom React hook that manages a boolean state with toggle functionality.

## Function Signature

```typescript
function useToggle(initialValue?: boolean): [boolean, () => void, (value: boolean) => void]
```

## Parameters

- `initialValue`: The initial boolean value (default: `false`)

## Return Value

A tuple containing:
1. `value`: The current boolean state
2. `toggle`: A function that toggles the state
3. `setValue`: A function that sets the state to a specific value

## Examples

```typescript
function MyComponent() {
  const [isOn, toggle, setIsOn] = useToggle(false);
  
  return (
    <div>
      <p>Light is: {isOn ? 'ON' : 'OFF'}</p>
      <button onClick={toggle}>Toggle</button>
      <button onClick={() => setIsOn(true)}>Turn On</button>
      <button onClick={() => setIsOn(false)}>Turn Off</button>
    </div>
  );
}
```

## Requirements

1. Default initial value should be `false`
2. `toggle` function should flip the boolean state
3. `setValue` function should set state to the provided value
4. Functions should have stable references (use `useCallback`)

## Hints

1. Use `useState` for the boolean state
2. Use `useCallback` to memoize the toggle and setValue functions
3. Make sure the functions don't change on re-renders

## Run Tests

```bash
npm test -- --testPathPattern=useToggle
```
