import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { usePrevious } from './usePrevious';

describe('usePrevious', () => {
    it('should return undefined on first render', () => {
        const { result } = renderHook(() => usePrevious(0));
        expect(result.current).toBe(undefined);
    });

    it('should return previous value after update', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: 0 } }
        );

        expect(result.current).toBe(undefined);

        rerender({ value: 1 });
        expect(result.current).toBe(0);

        rerender({ value: 2 });
        expect(result.current).toBe(1);

        rerender({ value: 3 });
        expect(result.current).toBe(2);
    });

    it('should work with strings', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: 'initial' } }
        );

        expect(result.current).toBe(undefined);

        rerender({ value: 'updated' });
        expect(result.current).toBe('initial');
    });

    it('should work with objects', () => {
        const obj1 = { id: 1 };
        const obj2 = { id: 2 };

        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: obj1 } }
        );

        expect(result.current).toBe(undefined);

        rerender({ value: obj2 });
        expect(result.current).toBe(obj1);
    });

    it('should handle null and undefined values', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: null as string | null } }
        );

        expect(result.current).toBe(undefined);

        rerender({ value: 'value' });
        expect(result.current).toBe(null);

        rerender({ value: null });
        expect(result.current).toBe('value');
    });

    it('should handle same value updates', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: 5 } }
        );

        rerender({ value: 5 });
        expect(result.current).toBe(5);

        rerender({ value: 5 });
        expect(result.current).toBe(5);
    });

    it('should work with boolean values', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: true } }
        );

        expect(result.current).toBe(undefined);

        rerender({ value: false });
        expect(result.current).toBe(true);

        rerender({ value: true });
        expect(result.current).toBe(false);
    });
});
