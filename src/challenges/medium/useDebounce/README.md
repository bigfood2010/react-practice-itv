# useDebounce Hook

## Difficulty: Medium

## Description

Create a hook that returns a debounced value.

## Function Signature

```typescript
function useDebounce<T>(value: T, delay: number): T
```

## Examples

```typescript
function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);

  useEffect(() => {
    if (debouncedSearch) {
      // Only fires 300ms after user stops typing
      fetchSearchResults(debouncedSearch);
    }
  }, [debouncedSearch]);

  return <input onChange={(e) => setSearchTerm(e.target.value)} />;
}
```

## Requirements

1. Return the initial value immediately
2. Update the returned value after the delay
3. Cancel pending updates when value changes again
4. Clean up timeout on unmount

## Run Tests

```bash
npm test -- --testPathPattern=useDebounce
```
