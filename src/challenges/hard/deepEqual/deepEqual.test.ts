import { describe, it, expect } from 'vitest';
import { deepEqual } from './deepEqual';

describe('deepEqual', () => {
    it('should compare primitive values', () => {
        expect(deepEqual(1, 1)).toBe(true);
        expect(deepEqual(1, 2)).toBe(false);
        expect(deepEqual('a', 'a')).toBe(true);
        expect(deepEqual('a', 'b')).toBe(false);
        expect(deepEqual(true, true)).toBe(true);
        expect(deepEqual(true, false)).toBe(false);
    });

    it('should compare null and undefined', () => {
        expect(deepEqual(null, null)).toBe(true);
        expect(deepEqual(undefined, undefined)).toBe(true);
        expect(deepEqual(null, undefined)).toBe(false);
    });

    it('should compare simple objects', () => {
        expect(deepEqual({ a: 1 }, { a: 1 })).toBe(true);
        expect(deepEqual({ a: 1 }, { a: 2 })).toBe(false);
        expect(deepEqual({ a: 1 }, { b: 1 })).toBe(false);
    });

    it('should compare nested objects', () => {
        expect(deepEqual({ a: { b: { c: 1 } } }, { a: { b: { c: 1 } } })).toBe(true);
        expect(deepEqual({ a: { b: { c: 1 } } }, { a: { b: { c: 2 } } })).toBe(false);
    });

    it('should compare arrays', () => {
        expect(deepEqual([1, 2, 3], [1, 2, 3])).toBe(true);
        expect(deepEqual([1, 2, 3], [1, 2, 4])).toBe(false);
        expect(deepEqual([1, 2, 3], [1, 2])).toBe(false);
    });

    it('should compare nested arrays', () => {
        expect(deepEqual([[1, 2], [3, 4]], [[1, 2], [3, 4]])).toBe(true);
        expect(deepEqual([[1, 2], [3, 4]], [[1, 2], [3, 5]])).toBe(false);
    });

    it('should compare mixed arrays and objects', () => {
        expect(deepEqual([{ a: 1 }, { b: 2 }], [{ a: 1 }, { b: 2 }])).toBe(true);
        expect(deepEqual({ arr: [1, 2] }, { arr: [1, 2] })).toBe(true);
        expect(deepEqual({ arr: [1, 2] }, { arr: [1, 3] })).toBe(false);
    });

    it('should compare Date objects', () => {
        const date1 = new Date('2024-01-01');
        const date2 = new Date('2024-01-01');
        const date3 = new Date('2024-01-02');

        expect(deepEqual(date1, date2)).toBe(true);
        expect(deepEqual(date1, date3)).toBe(false);
    });

    it('should compare RegExp objects', () => {
        expect(deepEqual(/test/gi, /test/gi)).toBe(true);
        expect(deepEqual(/test/gi, /test/g)).toBe(false);
        expect(deepEqual(/test/, /other/)).toBe(false);
    });

    it('should compare objects with different key counts', () => {
        expect(deepEqual({ a: 1, b: 2 }, { a: 1 })).toBe(false);
        expect(deepEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false);
    });

    it('should handle NaN', () => {
        expect(deepEqual(NaN, NaN)).toBe(true);
    });

    it('should compare +0 and -0', () => {
        expect(deepEqual(0, -0)).toBe(true);
    });

    it('should return false for different types', () => {
        expect(deepEqual(1, '1')).toBe(false);
        expect(deepEqual([], {})).toBe(false);
        expect(deepEqual(null, {})).toBe(false);
    });

    it('should handle empty objects and arrays', () => {
        expect(deepEqual({}, {})).toBe(true);
        expect(deepEqual([], [])).toBe(true);
        expect(deepEqual({}, [])).toBe(false);
    });
});
