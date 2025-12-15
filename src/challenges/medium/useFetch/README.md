# useFetch Hook

## Difficulty: Medium

## Description

Create a custom React hook for data fetching with loading and error states.

## Function Signature

```typescript
interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

function useFetch<T = any>(url: string): UseFetchResult<T>
```

## Examples

```typescript
function UserProfile({ userId }) {
  const { data, loading, error, refetch } = useFetch(`/api/users/${userId}`);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return (
    <div>
      <h1>{data.name}</h1>
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}
```

## Requirements

1. Start with `loading: true` and `data: null`
2. Set `loading: false` and `data` when fetch completes
3. Handle errors and set `error` state
4. Provide `refetch` function to manually trigger a new fetch
5. Refetch when URL changes

## Run Tests

```bash
npm test -- --testPathPattern=useFetch
```
