import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
    beforeEach(() => {
        localStorage.clear();
        vi.clearAllMocks();
    });

    it('should initialize with initial value when localStorage is empty', () => {
        const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
        expect(result.current[0]).toBe('initial');
    });

    it('should initialize with value from localStorage if present', () => {
        localStorage.setItem('test-key', JSON.stringify('stored-value'));
        const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
        expect(result.current[0]).toBe('stored-value');
    });

    it('should update localStorage when value changes', () => {
        const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));

        act(() => {
            result.current[1]('new-value');
        });

        expect(result.current[0]).toBe('new-value');
        expect(JSON.parse(localStorage.getItem('test-key')!)).toBe('new-value');
    });

    it('should handle objects', () => {
        const initialObj = { name: 'John', age: 30 };
        const { result } = renderHook(() => useLocalStorage('test-key', initialObj));

        expect(result.current[0]).toEqual(initialObj);

        const newObj = { name: 'Jane', age: 25 };
        act(() => {
            result.current[1](newObj);
        });

        expect(result.current[0]).toEqual(newObj);
        expect(JSON.parse(localStorage.getItem('test-key')!)).toEqual(newObj);
    });

    it('should handle arrays', () => {
        const initialArr = [1, 2, 3];
        const { result } = renderHook(() => useLocalStorage('test-key', initialArr));

        expect(result.current[0]).toEqual(initialArr);

        const newArr = [4, 5, 6];
        act(() => {
            result.current[1](newArr);
        });

        expect(result.current[0]).toEqual(newArr);
    });

    it('should support functional updates', () => {
        const { result } = renderHook(() => useLocalStorage('count', 0));

        act(() => {
            result.current[1]((prev) => prev + 1);
        });

        expect(result.current[0]).toBe(1);

        act(() => {
            result.current[1]((prev) => prev + 1);
        });

        expect(result.current[0]).toBe(2);
    });

    it('should handle boolean values', () => {
        const { result } = renderHook(() => useLocalStorage('bool-key', false));

        expect(result.current[0]).toBe(false);

        act(() => {
            result.current[1](true);
        });

        expect(result.current[0]).toBe(true);
        expect(JSON.parse(localStorage.getItem('bool-key')!)).toBe(true);
    });

    it('should handle null values', () => {
        const { result } = renderHook(() => useLocalStorage<string | null>('null-key', null));

        expect(result.current[0]).toBe(null);

        act(() => {
            result.current[1]('not-null');
        });

        expect(result.current[0]).toBe('not-null');
    });

    it('should handle invalid JSON in localStorage gracefully', () => {
        localStorage.setItem('test-key', 'invalid-json');

        const { result } = renderHook(() => useLocalStorage('test-key', 'fallback'));

        expect(result.current[0]).toBe('fallback');
    });
});
