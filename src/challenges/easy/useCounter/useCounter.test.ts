import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

describe('useCounter', () => {
    it('should initialize with 0 by default', () => {
        const { result } = renderHook(() => useCounter());
        expect(result.current.count).toBe(0);
    });

    it('should initialize with provided value', () => {
        const { result } = renderHook(() => useCounter(10));
        expect(result.current.count).toBe(10);
    });

    it('should increment count', () => {
        const { result } = renderHook(() => useCounter(0));

        act(() => {
            result.current.increment();
        });

        expect(result.current.count).toBe(1);
    });

    it('should decrement count', () => {
        const { result } = renderHook(() => useCounter(5));

        act(() => {
            result.current.decrement();
        });

        expect(result.current.count).toBe(4);
    });

    it('should reset to initial value', () => {
        const { result } = renderHook(() => useCounter(10));

        act(() => {
            result.current.increment();
            result.current.increment();
        });
        expect(result.current.count).toBe(12);

        act(() => {
            result.current.reset();
        });
        expect(result.current.count).toBe(10);
    });

    it('should set count to specific value', () => {
        const { result } = renderHook(() => useCounter(0));

        act(() => {
            result.current.setCount(100);
        });

        expect(result.current.count).toBe(100);
    });

    it('should handle negative numbers', () => {
        const { result } = renderHook(() => useCounter(-5));
        expect(result.current.count).toBe(-5);

        act(() => {
            result.current.decrement();
        });
        expect(result.current.count).toBe(-6);
    });

    it('should allow going below zero', () => {
        const { result } = renderHook(() => useCounter(0));

        act(() => {
            result.current.decrement();
        });

        expect(result.current.count).toBe(-1);
    });

    it('should return stable function references', () => {
        const { result, rerender } = renderHook(() => useCounter(0));

        const increment1 = result.current.increment;
        const decrement1 = result.current.decrement;
        const reset1 = result.current.reset;

        rerender();

        expect(result.current.increment).toBe(increment1);
        expect(result.current.decrement).toBe(decrement1);
        expect(result.current.reset).toBe(reset1);
    });
});
