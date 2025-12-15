import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { usePrevious } from './usePrevious';

describe('usePrevious', () => {
    it('should return undefined on first render', () => {
        const { result } = renderHook(() => usePrevious('initial'));
        expect(result.current).toBeUndefined();
    });

    it('should return the previous value after rerender', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: 'first' } }
        );

        expect(result.current).toBeUndefined();

        rerender({ value: 'second' });
        expect(result.current).toBe('first');

        rerender({ value: 'third' });
        expect(result.current).toBe('second');
    });

    it('should work with numbers', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: 0 } }
        );

        expect(result.current).toBeUndefined();

        rerender({ value: 1 });
        expect(result.current).toBe(0);

        rerender({ value: 5 });
        expect(result.current).toBe(1);

        rerender({ value: 100 });
        expect(result.current).toBe(5);
    });

    it('should work with objects', () => {
        const obj1 = { name: 'Alice', age: 25 };
        const obj2 = { name: 'Bob', age: 30 };
        const obj3 = { name: 'Charlie', age: 35 };

        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: obj1 } }
        );

        expect(result.current).toBeUndefined();

        rerender({ value: obj2 });
        expect(result.current).toBe(obj1);

        rerender({ value: obj3 });
        expect(result.current).toBe(obj2);
    });

    it('should work with arrays', () => {
        const arr1 = [1, 2, 3];
        const arr2 = [4, 5, 6];
        const arr3 = [7, 8, 9];

        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: arr1 } }
        );

        expect(result.current).toBeUndefined();

        rerender({ value: arr2 });
        expect(result.current).toBe(arr1);

        rerender({ value: arr3 });
        expect(result.current).toBe(arr2);
    });

    it('should work with boolean values', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: true } }
        );

        expect(result.current).toBeUndefined();

        rerender({ value: false });
        expect(result.current).toBe(true);

        rerender({ value: true });
        expect(result.current).toBe(false);
    });

    it('should work with null values', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: 'not null' as string | null } }
        );

        expect(result.current).toBeUndefined();

        rerender({ value: null });
        expect(result.current).toBe('not null');

        rerender({ value: 'back to string' });
        expect(result.current).toBeNull();
    });

    it('should handle multiple rapid updates correctly', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: 'a' } }
        );

        rerender({ value: 'b' });
        rerender({ value: 'c' });
        rerender({ value: 'd' });
        rerender({ value: 'e' });

        // Should have the value from the previous render
        expect(result.current).toBe('d');
    });

    it('should not cause additional re-renders when updating', () => {
        let renderCount = 0;

        const { result, rerender } = renderHook(
            ({ value }) => {
                renderCount++;
                return usePrevious(value);
            },
            { initialProps: { value: 1 } }
        );

        expect(renderCount).toBe(1);

        rerender({ value: 2 });
        expect(renderCount).toBe(2);

        rerender({ value: 3 });
        expect(renderCount).toBe(3);

        // Each rerender should only cause one render cycle
        // usePrevious should not trigger extra renders
    });

    it('should work with undefined as a valid value', () => {
        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: 'defined' as string | undefined } }
        );

        expect(result.current).toBeUndefined();

        rerender({ value: undefined });
        expect(result.current).toBe('defined');

        rerender({ value: 'defined again' });
        expect(result.current).toBeUndefined();
    });

    it('should preserve reference equality for objects', () => {
        const obj = { key: 'value' };

        const { result, rerender } = renderHook(
            ({ value }) => usePrevious(value),
            { initialProps: { value: obj } }
        );

        const newObj = { key: 'new value' };
        rerender({ value: newObj });

        // Should be the exact same reference, not a copy
        expect(result.current).toBe(obj);
    });
});
