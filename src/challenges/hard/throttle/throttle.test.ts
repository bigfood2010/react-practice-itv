import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { throttle } from './throttle';

describe('throttle', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('should execute immediately on first call', () => {
        const fn = vi.fn();
        const throttledFn = throttle(fn, 100);

        throttledFn();
        expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should not execute again within the wait period', () => {
        const fn = vi.fn();
        const throttledFn = throttle(fn, 100);

        throttledFn();
        throttledFn();
        throttledFn();

        expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should execute again after wait period', () => {
        const fn = vi.fn();
        const throttledFn = throttle(fn, 100);

        throttledFn();
        expect(fn).toHaveBeenCalledTimes(1);

        vi.advanceTimersByTime(100);
        throttledFn();
        expect(fn).toHaveBeenCalledTimes(2);
    });

    it('should pass arguments correctly', () => {
        const fn = vi.fn();
        const throttledFn = throttle(fn, 100);

        throttledFn('a', 'b');
        expect(fn).toHaveBeenCalledWith('a', 'b');
    });

    it('should use latest arguments for trailing call', () => {
        const fn = vi.fn();
        const throttledFn = throttle(fn, 100);

        throttledFn(1);
        throttledFn(2);
        throttledFn(3);

        expect(fn).toHaveBeenCalledTimes(1);
        expect(fn).toHaveBeenLastCalledWith(1);

        vi.advanceTimersByTime(100);

        // Trailing call with last arguments
        expect(fn).toHaveBeenCalledTimes(2);
        expect(fn).toHaveBeenLastCalledWith(3);
    });

    it('should reset after wait period', () => {
        const fn = vi.fn();
        const throttledFn = throttle(fn, 100);

        throttledFn();
        vi.advanceTimersByTime(100);

        throttledFn();
        vi.advanceTimersByTime(100);

        expect(fn).toHaveBeenCalledTimes(2);
    });

    it('should handle rapid calls followed by delay', () => {
        const fn = vi.fn();
        const throttledFn = throttle(fn, 100);

        // Rapid calls
        for (let i = 0; i < 10; i++) {
            throttledFn(i);
            vi.advanceTimersByTime(10);
        }

        vi.advanceTimersByTime(100);

        // Should have: immediate call + trailing call
        expect(fn).toHaveBeenCalledTimes(2);
    });

    it('should work with zero wait time', () => {
        const fn = vi.fn();
        const throttledFn = throttle(fn, 0);

        throttledFn();
        vi.advanceTimersByTime(0);
        throttledFn();
        vi.advanceTimersByTime(0);

        expect(fn).toHaveBeenCalledTimes(2);
    });
});
