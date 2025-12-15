/**
 * Throttle Function
 * 
 * Create a throttled version of a function that only executes
 * at most once per specified time period.
 * 
 * @example
 * const throttledFn = throttle((x) => console.log(x), 1000);
 * throttledFn(1); // logs 1 immediately
 * throttledFn(2); // ignored (within 1000ms)
 * // after 1000ms
 * throttledFn(3); // logs 3
 */
export function throttle<T extends (...args: any[]) => any>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    // TODO: Implement this function
    throw new Error('Not implemented');
}
