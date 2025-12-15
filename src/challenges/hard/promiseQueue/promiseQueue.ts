/**
 * Promise Queue
 * 
 * Execute promises with a concurrency limit.
 * 
 * @example
 * const queue = createPromiseQueue(2); // max 2 concurrent
 * queue.add(() => fetch('/api/1'));
 * queue.add(() => fetch('/api/2'));
 * queue.add(() => fetch('/api/3')); // waits for one to complete
 */
export interface PromiseQueue {
    add: <T>(task: () => Promise<T>) => Promise<T>;
    size: () => number;
    pending: () => number;
}

export function createPromiseQueue(concurrency: number): PromiseQueue {
    // TODO: Implement this function
    throw new Error('Not implemented');
}
