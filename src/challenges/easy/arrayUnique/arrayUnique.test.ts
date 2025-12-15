import { describe, it, expect } from 'vitest';
import { arrayUnique } from './arrayUnique';

describe('arrayUnique', () => {
    it('should remove duplicate numbers', () => {
        expect(arrayUnique([1, 2, 2, 3, 4, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    });

    it('should remove duplicate strings', () => {
        expect(arrayUnique(['a', 'b', 'a', 'c', 'b'])).toEqual(['a', 'b', 'c']);
    });

    it('should handle empty array', () => {
        expect(arrayUnique([])).toEqual([]);
    });

    it('should handle array with no duplicates', () => {
        expect(arrayUnique([1, 2, 3])).toEqual([1, 2, 3]);
    });

    it('should handle array with all same values', () => {
        expect(arrayUnique([5, 5, 5, 5])).toEqual([5]);
    });

    it('should preserve order of first occurrence', () => {
        expect(arrayUnique([3, 1, 2, 1, 3, 2])).toEqual([3, 1, 2]);
    });

    it('should handle mixed types', () => {
        expect(arrayUnique([1, '1', 2, '2', 1, '1'])).toEqual([1, '1', 2, '2']);
    });

    it('should work with boolean values', () => {
        expect(arrayUnique([true, false, true, false])).toEqual([true, false]);
    });

    it('should handle null and undefined', () => {
        expect(arrayUnique([null, undefined, null, undefined])).toEqual([null, undefined]);
    });

    it('should handle single element', () => {
        expect(arrayUnique([42])).toEqual([42]);
    });
});
