import { describe, it, expect, vi } from 'vitest';
import { createPromiseQueue } from './promiseQueue';

describe('createPromiseQueue', () => {
    it('should execute tasks and return results', async () => {
        const queue = createPromiseQueue(2);

        const result = await queue.add(() => Promise.resolve(42));
        expect(result).toBe(42);
    });

    it('should respect concurrency limit', async () => {
        const queue = createPromiseQueue(2);
        const running: number[] = [];
        let maxRunning = 0;

        const createTask = (id: number) => queue.add(() => {
            running.push(id);
            maxRunning = Math.max(maxRunning, running.length);
            return new Promise<number>(resolve => {
                setTimeout(() => {
                    running.splice(running.indexOf(id), 1);
                    resolve(id);
                }, 50);
            });
        });

        await Promise.all([
            createTask(1),
            createTask(2),
            createTask(3),
            createTask(4),
        ]);

        expect(maxRunning).toBe(2);
    });

    it('should process all tasks', async () => {
        const queue = createPromiseQueue(2);

        const results = await Promise.all([
            queue.add(() => Promise.resolve(1)),
            queue.add(() => Promise.resolve(2)),
            queue.add(() => Promise.resolve(3)),
            queue.add(() => Promise.resolve(4)),
        ]);

        expect(results).toEqual([1, 2, 3, 4]);
    });

    it('should handle rejected promises', async () => {
        const queue = createPromiseQueue(2);

        await expect(
            queue.add(() => Promise.reject(new Error('failed')))
        ).rejects.toThrow('failed');
    });

    it('should continue processing after rejection', async () => {
        const queue = createPromiseQueue(2);

        const promise1 = queue.add(() => Promise.reject(new Error('failed'))).catch(() => 'caught');
        const promise2 = queue.add(() => Promise.resolve('success'));

        const results = await Promise.all([promise1, promise2]);
        expect(results).toEqual(['caught', 'success']);
    });

    it('should report queue size', async () => {
        const queue = createPromiseQueue(1);

        expect(queue.size()).toBe(0);

        const p1 = queue.add(() => new Promise(resolve => setTimeout(resolve, 100)));
        const p2 = queue.add(() => Promise.resolve());

        // One running, one waiting
        expect(queue.pending()).toBe(1);
        expect(queue.size()).toBeGreaterThanOrEqual(1);

        await Promise.all([p1, p2]);
        expect(queue.size()).toBe(0);
    });

    it('should work with concurrency of 1 (sequential)', async () => {
        const queue = createPromiseQueue(1);
        const order: number[] = [];

        await Promise.all([
            queue.add(async () => { order.push(1); return 1; }),
            queue.add(async () => { order.push(2); return 2; }),
            queue.add(async () => { order.push(3); return 3; }),
        ]);

        expect(order).toEqual([1, 2, 3]);
    });

    it('should work with high concurrency', async () => {
        const queue = createPromiseQueue(100);

        const results = await Promise.all(
            Array.from({ length: 50 }, (_, i) =>
                queue.add(() => Promise.resolve(i))
            )
        );

        expect(results).toHaveLength(50);
    });
});
