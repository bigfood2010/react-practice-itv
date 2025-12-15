import { describe, it, expect, vi } from 'vitest';
import { memoize } from './memoize';

describe('memoize', () => {
    it('should cache results for same arguments', () => {
        const fn = vi.fn((a: number, b: number) => a + b);
        const memoizedFn = memoize(fn);

        expect(memoizedFn(1, 2)).toBe(3);
        expect(memoizedFn(1, 2)).toBe(3);
        expect(memoizedFn(1, 2)).toBe(3);

        expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should compute for different arguments', () => {
        const fn = vi.fn((a: number, b: number) => a + b);
        const memoizedFn = memoize(fn);

        expect(memoizedFn(1, 2)).toBe(3);
        expect(memoizedFn(2, 3)).toBe(5);
        expect(memoizedFn(1, 2)).toBe(3);

        expect(fn).toHaveBeenCalledTimes(2);
    });

    it('should work with single argument', () => {
        const fn = vi.fn((x: number) => x * 2);
        const memoizedFn = memoize(fn);

        expect(memoizedFn(5)).toBe(10);
        expect(memoizedFn(5)).toBe(10);
        expect(memoizedFn(10)).toBe(20);

        expect(fn).toHaveBeenCalledTimes(2);
    });

    it('should work with string arguments', () => {
        const fn = vi.fn((a: string, b: string) => a + b);
        const memoizedFn = memoize(fn);

        expect(memoizedFn('hello', ' world')).toBe('hello world');
        expect(memoizedFn('hello', ' world')).toBe('hello world');

        expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should work with no arguments', () => {
        const fn = vi.fn(() => Math.random());
        const memoizedFn = memoize(fn);

        const result1 = memoizedFn();
        const result2 = memoizedFn();

        expect(result1).toBe(result2);
        expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should handle object arguments', () => {
        const fn = vi.fn((obj: { a: number }) => obj.a * 2);
        const memoizedFn = memoize(fn);

        const obj = { a: 5 };
        expect(memoizedFn(obj)).toBe(10);
        expect(memoizedFn(obj)).toBe(10);

        expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should treat different objects with same values as different', () => {
        const fn = vi.fn((obj: { a: number }) => obj.a * 2);
        const memoizedFn = memoize(fn);

        expect(memoizedFn({ a: 5 })).toBe(10);
        expect(memoizedFn({ a: 5 })).toBe(10);

        // Different object references, so should compute twice
        expect(fn).toHaveBeenCalledTimes(2);
    });

    it('should preserve this context', () => {
        const obj = {
            multiplier: 2,
            compute: memoize(function (this: { multiplier: number }, x: number) {
                return x * this.multiplier;
            }),
        };

        expect(obj.compute(5)).toBe(10);
        expect(obj.compute(5)).toBe(10);
    });
});
