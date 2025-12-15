import { useState, useCallback } from 'react';

/**
 * useCounter Hook
 * 
 * A custom hook that manages a counter with increment, decrement, and reset.
 * 
 * @param initialValue - The initial counter value (default: 0)
 * @returns An object with count, increment, decrement, reset, and setCount
 */
export interface UseCounterReturn {
    count: number;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
    setCount: (value: number) => void;
}

export function useCounter(initialValue: number = 0): UseCounterReturn {
    // TODO: Implement this hook
    throw new Error('Not implemented');
}
