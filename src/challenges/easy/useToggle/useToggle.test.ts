import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useToggle } from './useToggle';

describe('useToggle', () => {
    it('should initialize with false by default', () => {
        const { result } = renderHook(() => useToggle());
        expect(result.current[0]).toBe(false);
    });

    it('should initialize with provided value', () => {
        const { result } = renderHook(() => useToggle(true));
        expect(result.current[0]).toBe(true);
    });

    it('should toggle from false to true', () => {
        const { result } = renderHook(() => useToggle(false));

        act(() => {
            result.current[1](); // toggle
        });

        expect(result.current[0]).toBe(true);
    });

    it('should toggle from true to false', () => {
        const { result } = renderHook(() => useToggle(true));

        act(() => {
            result.current[1](); // toggle
        });

        expect(result.current[0]).toBe(false);
    });

    it('should toggle multiple times', () => {
        const { result } = renderHook(() => useToggle(false));

        act(() => {
            result.current[1](); // toggle to true
        });
        expect(result.current[0]).toBe(true);

        act(() => {
            result.current[1](); // toggle to false
        });
        expect(result.current[0]).toBe(false);

        act(() => {
            result.current[1](); // toggle to true
        });
        expect(result.current[0]).toBe(true);
    });

    it('should set value directly with setValue', () => {
        const { result } = renderHook(() => useToggle(false));

        act(() => {
            result.current[2](true); // setValue
        });

        expect(result.current[0]).toBe(true);
    });

    it('should allow setValue to set same value', () => {
        const { result } = renderHook(() => useToggle(true));

        act(() => {
            result.current[2](true); // setValue to same value
        });

        expect(result.current[0]).toBe(true);
    });

    it('should return stable function references', () => {
        const { result, rerender } = renderHook(() => useToggle(false));

        const toggle1 = result.current[1];
        const setValue1 = result.current[2];

        rerender();

        expect(result.current[1]).toBe(toggle1);
        expect(result.current[2]).toBe(setValue1);
    });
});
