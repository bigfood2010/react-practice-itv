import { describe, it, expect } from 'vitest';
import { groupByKey } from './groupByKey';

describe('groupByKey', () => {
    it('should group objects by a string key', () => {
        const input = [
            { type: 'fruit', name: 'apple' },
            { type: 'vegetable', name: 'carrot' },
            { type: 'fruit', name: 'banana' },
        ];
        const result = groupByKey(input, 'type');
        expect(result).toEqual({
            fruit: [
                { type: 'fruit', name: 'apple' },
                { type: 'fruit', name: 'banana' },
            ],
            vegetable: [{ type: 'vegetable', name: 'carrot' }],
        });
    });

    it('should handle empty array', () => {
        expect(groupByKey([], 'key')).toEqual({});
    });

    it('should group by numeric values', () => {
        const input = [
            { age: 25, name: 'Alice' },
            { age: 30, name: 'Bob' },
            { age: 25, name: 'Charlie' },
        ];
        const result = groupByKey(input, 'age');
        expect(result).toEqual({
            '25': [
                { age: 25, name: 'Alice' },
                { age: 25, name: 'Charlie' },
            ],
            '30': [{ age: 30, name: 'Bob' }],
        });
    });

    it('should handle single item groups', () => {
        const input = [
            { category: 'a', value: 1 },
            { category: 'b', value: 2 },
            { category: 'c', value: 3 },
        ];
        const result = groupByKey(input, 'category');
        expect(result).toEqual({
            a: [{ category: 'a', value: 1 }],
            b: [{ category: 'b', value: 2 }],
            c: [{ category: 'c', value: 3 }],
        });
    });

    it('should preserve order within groups', () => {
        const input = [
            { type: 'a', order: 1 },
            { type: 'a', order: 2 },
            { type: 'a', order: 3 },
        ];
        const result = groupByKey(input, 'type');
        expect(result.a[0].order).toBe(1);
        expect(result.a[1].order).toBe(2);
        expect(result.a[2].order).toBe(3);
    });

    it('should handle boolean key values', () => {
        const input = [
            { active: true, name: 'A' },
            { active: false, name: 'B' },
            { active: true, name: 'C' },
        ];
        const result = groupByKey(input, 'active');
        expect(result['true']).toHaveLength(2);
        expect(result['false']).toHaveLength(1);
    });
});
