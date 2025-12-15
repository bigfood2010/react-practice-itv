import { describe, it, expect } from 'vitest';
import { arrayChunk } from './arrayChunk';

describe('arrayChunk', () => {
    it('should split an array into chunks of the specified size', () => {
        expect(arrayChunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    });

    it('should handle arrays that divide evenly', () => {
        expect(arrayChunk([1, 2, 3, 4, 5, 6], 2)).toEqual([[1, 2], [3, 4], [5, 6]]);
    });

    it('should handle chunk size of 1', () => {
        expect(arrayChunk([1, 2, 3], 1)).toEqual([[1], [2], [3]]);
    });

    it('should handle chunk size larger than array length', () => {
        expect(arrayChunk([1, 2], 5)).toEqual([[1, 2]]);
    });

    it('should handle empty array', () => {
        expect(arrayChunk([], 3)).toEqual([]);
    });

    it('should work with strings', () => {
        expect(arrayChunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']]);
    });

    it('should work with mixed types', () => {
        expect(arrayChunk([1, 'a', true, null], 2)).toEqual([[1, 'a'], [true, null]]);
    });

    it('should handle chunk size of 3', () => {
        expect(arrayChunk([1, 2, 3, 4, 5, 6, 7, 8], 3)).toEqual([[1, 2, 3], [4, 5, 6], [7, 8]]);
    });
});
