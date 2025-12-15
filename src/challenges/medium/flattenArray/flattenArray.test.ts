import { describe, it, expect } from 'vitest';
import { flattenArray } from './flattenArray';

describe('flattenArray', () => {
    it('should flatten array by one level by default', () => {
        expect(flattenArray([1, [2, 3], 4])).toEqual([1, 2, 3, 4]);
    });

    it('should flatten array to specified depth', () => {
        expect(flattenArray([1, [2, [3, [4]]]], 1)).toEqual([1, 2, [3, [4]]]);
        expect(flattenArray([1, [2, [3, [4]]]], 2)).toEqual([1, 2, 3, [4]]);
        expect(flattenArray([1, [2, [3, [4]]]], 3)).toEqual([1, 2, 3, 4]);
    });

    it('should completely flatten with Infinity depth', () => {
        expect(flattenArray([1, [2, [3, [4, [5]]]]], Infinity)).toEqual([1, 2, 3, 4, 5]);
    });

    it('should handle empty arrays', () => {
        expect(flattenArray([])).toEqual([]);
    });

    it('should handle already flat array', () => {
        expect(flattenArray([1, 2, 3, 4])).toEqual([1, 2, 3, 4]);
    });

    it('should handle depth of 0', () => {
        expect(flattenArray([1, [2, 3]], 0)).toEqual([1, [2, 3]]);
    });

    it('should handle mixed types', () => {
        expect(flattenArray([1, ['a', [true, [null]]], 2], 2)).toEqual([1, 'a', true, [null], 2]);
    });

    it('should handle multiple nested arrays at same level', () => {
        expect(flattenArray([[1, 2], [3, 4], [5, 6]])).toEqual([1, 2, 3, 4, 5, 6]);
    });

    it('should handle empty nested arrays', () => {
        expect(flattenArray([1, [], [2, []], 3])).toEqual([1, 2, 3]);
    });

    it('should handle deeply nested single elements', () => {
        expect(flattenArray([[[[[1]]]]], Infinity)).toEqual([1]);
    });
});
