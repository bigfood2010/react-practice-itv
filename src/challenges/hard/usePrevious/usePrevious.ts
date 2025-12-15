import { useRef, useEffect } from 'react';

/**
 * usePrevious Hook
 * 
 * A hook that returns the previous value of a variable.
 * 
 * @param value - The current value to track
 * @returns The previous value (undefined on first render)
 * 
 * @example
 * const [count, setCount] = useState(0);
 * const prevCount = usePrevious(count);
 */
export function usePrevious<T>(value: T): T | undefined {
    // TODO: Implement this hook
    throw new Error('Not implemented');
}
