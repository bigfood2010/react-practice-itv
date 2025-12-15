import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('should return initial value immediately', () => {
        const { result } = renderHook(() => useDebounce('initial', 500));
        expect(result.current).toBe('initial');
    });

    it('should debounce value updates', () => {
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'initial', delay: 500 } }
        );

        rerender({ value: 'updated', delay: 500 });

        // Value should not change immediately
        expect(result.current).toBe('initial');

        // Fast forward time
        act(() => {
            vi.advanceTimersByTime(500);
        });

        expect(result.current).toBe('updated');
    });

    it('should cancel previous timeout on rapid updates', () => {
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'a', delay: 500 } }
        );

        rerender({ value: 'b', delay: 500 });
        act(() => {
            vi.advanceTimersByTime(200);
        });

        rerender({ value: 'c', delay: 500 });
        act(() => {
            vi.advanceTimersByTime(200);
        });

        rerender({ value: 'd', delay: 500 });

        // Should still be initial value
        expect(result.current).toBe('a');

        act(() => {
            vi.advanceTimersByTime(500);
        });

        // Should be last value
        expect(result.current).toBe('d');
    });

    it('should work with different data types', () => {
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: { count: 0 }, delay: 300 } }
        );

        rerender({ value: { count: 5 }, delay: 300 });

        expect(result.current).toEqual({ count: 0 });

        act(() => {
            vi.advanceTimersByTime(300);
        });

        expect(result.current).toEqual({ count: 5 });
    });

    it('should handle delay of 0', () => {
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'initial', delay: 0 } }
        );

        rerender({ value: 'updated', delay: 0 });

        act(() => {
            vi.advanceTimersByTime(0);
        });

        expect(result.current).toBe('updated');
    });

    it('should clean up timeout on unmount', () => {
        const clearTimeoutSpy = vi.spyOn(global, 'clearTimeout');

        const { unmount, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'initial', delay: 500 } }
        );

        rerender({ value: 'updated', delay: 500 });
        unmount();

        expect(clearTimeoutSpy).toHaveBeenCalled();
    });

    it('should update when delay changes', () => {
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'initial', delay: 500 } }
        );

        rerender({ value: 'updated', delay: 100 });

        act(() => {
            vi.advanceTimersByTime(100);
        });

        expect(result.current).toBe('updated');
    });
});
