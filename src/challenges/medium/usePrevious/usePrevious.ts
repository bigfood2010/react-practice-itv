import { useRef, useEffect } from 'react';

/**
 * usePrevious Hook
 * 
 * A hook that returns the previous value of a state or prop.
 * Useful for comparing current and previous values to detect changes.
 * 
 * @param value - The value to track
 * @returns The previous value (undefined on first render)
 * 
 * @example
 * const [count, setCount] = useState(0);
 * const prevCount = usePrevious(count);
 * // prevCount will be undefined initially, then will hold the previous count value
 */
export function usePrevious<T>(value: T): T | undefined {
    // TODO: Implement this hook
    // Hint: Use useRef to store the previous value
    // Hint: Use useEffect to update the ref after each render
    throw new Error('Not implemented');
}
