import { describe, it, expect } from 'vitest';
import { findMaxMin } from './findMaxMin';

describe('findMaxMin', () => {
    it('should find max and min in simple array', () => {
        expect(findMaxMin([1, 5, 3, 9, 2])).toEqual({ max: 9, min: 1 });
    });

    it('should handle negative numbers', () => {
        expect(findMaxMin([-5, -1, -10, -3])).toEqual({ max: -1, min: -10 });
    });

    it('should handle mixed positive and negative', () => {
        expect(findMaxMin([-5, 0, 5])).toEqual({ max: 5, min: -5 });
    });

    it('should handle single element', () => {
        expect(findMaxMin([42])).toEqual({ max: 42, min: 42 });
    });

    it('should handle two elements', () => {
        expect(findMaxMin([3, 7])).toEqual({ max: 7, min: 3 });
    });

    it('should handle all same values', () => {
        expect(findMaxMin([5, 5, 5, 5])).toEqual({ max: 5, min: 5 });
    });

    it('should handle decimal numbers', () => {
        expect(findMaxMin([1.5, 2.5, 0.5, 3.5])).toEqual({ max: 3.5, min: 0.5 });
    });

    it('should handle large numbers', () => {
        expect(findMaxMin([1000000, 2000000, 500000])).toEqual({ max: 2000000, min: 500000 });
    });

    it('should handle zero', () => {
        expect(findMaxMin([0, 0, 0])).toEqual({ max: 0, min: 0 });
    });

    it('should throw for empty array', () => {
        expect(() => findMaxMin([])).toThrow();
    });
});
