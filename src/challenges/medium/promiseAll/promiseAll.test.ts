import { describe, it, expect } from 'vitest';
import { promiseAll } from './promiseAll';

describe('promiseAll', () => {
    it('should resolve with array of results', async () => {
        const result = await promiseAll([
            Promise.resolve(1),
            Promise.resolve(2),
            Promise.resolve(3),
        ]);
        expect(result).toEqual([1, 2, 3]);
    });

    it('should handle empty array', async () => {
        const result = await promiseAll([]);
        expect(result).toEqual([]);
    });

    it('should preserve order', async () => {
        const result = await promiseAll([
            new Promise((resolve) => setTimeout(() => resolve('slow'), 100)),
            Promise.resolve('fast'),
        ]);
        expect(result).toEqual(['slow', 'fast']);
    });

    it('should reject if any promise rejects', async () => {
        await expect(
            promiseAll([
                Promise.resolve(1),
                Promise.reject(new Error('failed')),
                Promise.resolve(3),
            ])
        ).rejects.toThrow('failed');
    });

    it('should reject with first error', async () => {
        await expect(
            promiseAll([
                new Promise((_, reject) => setTimeout(() => reject(new Error('slow error')), 100)),
                Promise.reject(new Error('fast error')),
            ])
        ).rejects.toThrow('fast error');
    });

    it('should handle mixed types', async () => {
        const result = await promiseAll([
            Promise.resolve(1),
            Promise.resolve('two'),
            Promise.resolve(true),
        ]);
        expect(result).toEqual([1, 'two', true]);
    });

    it('should handle single promise', async () => {
        const result = await promiseAll([Promise.resolve(42)]);
        expect(result).toEqual([42]);
    });

    it('should handle all resolved promises concurrently', async () => {
        const start = Date.now();
        await promiseAll([
            new Promise((resolve) => setTimeout(() => resolve(1), 50)),
            new Promise((resolve) => setTimeout(() => resolve(2), 50)),
            new Promise((resolve) => setTimeout(() => resolve(3), 50)),
        ]);
        const elapsed = Date.now() - start;
        // Should complete in ~50ms, not ~150ms (sequential)
        expect(elapsed).toBeLessThan(100);
    });

    it('should handle promises that resolve with undefined', async () => {
        const result = await promiseAll([
            Promise.resolve(undefined),
            Promise.resolve(null),
        ]);
        expect(result).toEqual([undefined, null]);
    });
});
