import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { debounce } from './debounce';

describe('debounce', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('should delay function execution', () => {
        const fn = vi.fn();
        const debouncedFn = debounce(fn, 100);

        debouncedFn();
        expect(fn).not.toHaveBeenCalled();

        vi.advanceTimersByTime(100);
        expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should cancel previous call when called again within wait time', () => {
        const fn = vi.fn();
        const debouncedFn = debounce(fn, 100);

        debouncedFn();
        vi.advanceTimersByTime(50);
        debouncedFn();
        vi.advanceTimersByTime(50);

        expect(fn).not.toHaveBeenCalled();

        vi.advanceTimersByTime(50);
        expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should pass arguments to the debounced function', () => {
        const fn = vi.fn();
        const debouncedFn = debounce(fn, 100);

        debouncedFn('hello', 42);
        vi.advanceTimersByTime(100);

        expect(fn).toHaveBeenCalledWith('hello', 42);
    });

    it('should use the latest arguments when called multiple times', () => {
        const fn = vi.fn();
        const debouncedFn = debounce(fn, 100);

        debouncedFn(1);
        debouncedFn(2);
        debouncedFn(3);
        vi.advanceTimersByTime(100);

        expect(fn).toHaveBeenCalledTimes(1);
        expect(fn).toHaveBeenCalledWith(3);
    });

    it('should allow multiple separate calls after wait time', () => {
        const fn = vi.fn();
        const debouncedFn = debounce(fn, 100);

        debouncedFn(1);
        vi.advanceTimersByTime(100);

        debouncedFn(2);
        vi.advanceTimersByTime(100);

        expect(fn).toHaveBeenCalledTimes(2);
        expect(fn).toHaveBeenNthCalledWith(1, 1);
        expect(fn).toHaveBeenNthCalledWith(2, 2);
    });

    it('should handle zero wait time', () => {
        const fn = vi.fn();
        const debouncedFn = debounce(fn, 0);

        debouncedFn();
        vi.advanceTimersByTime(0);

        expect(fn).toHaveBeenCalled();
    });

    it('should handle rapid calls', () => {
        const fn = vi.fn();
        const debouncedFn = debounce(fn, 100);

        for (let i = 0; i < 100; i++) {
            debouncedFn(i);
            vi.advanceTimersByTime(10);
        }

        vi.advanceTimersByTime(100);
        expect(fn).toHaveBeenCalledTimes(1);
        expect(fn).toHaveBeenCalledWith(99);
    });
});
