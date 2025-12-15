# Group By Key

## Difficulty: Easy

## Description

Group an array of objects by a specified property/key.

## Function Signature

```typescript
function groupByKey<T>(array: T[], key: keyof T): Record<string, T[]>
```

## Examples

```typescript
const items = [
  { type: 'fruit', name: 'apple' },
  { type: 'vegetable', name: 'carrot' },
  { type: 'fruit', name: 'banana' }
];

groupByKey(items, 'type')
// Returns:
// {
//   fruit: [{ type: 'fruit', name: 'apple' }, { type: 'fruit', name: 'banana' }],
//   vegetable: [{ type: 'vegetable', name: 'carrot' }]
// }
```

## Run Tests

```bash
npm test -- --testPathPattern=groupByKey
```
