import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useVirtualScroll } from './useVirtualScroll';

describe('useVirtualScroll', () => {
    const createItems = (count: number) =>
        Array.from({ length: count }, (_, i) => ({ id: i, name: `Item ${i}` }));

    it('should calculate total height', () => {
        const items = createItems(100);
        const { result } = renderHook(() => useVirtualScroll({
            items,
            itemHeight: 50,
            containerHeight: 300,
        }));

        expect(result.current.totalHeight).toBe(5000); // 100 * 50
    });

    it('should return only visible items plus overscan', () => {
        const items = createItems(100);
        const { result } = renderHook(() => useVirtualScroll({
            items,
            itemHeight: 50,
            containerHeight: 200, // shows 4 items
            overscan: 2,
        }));

        // At scroll 0: visible items 0-3, plus 2 overscan below = items 0-5
        expect(result.current.virtualItems.length).toBeLessThanOrEqual(8);
        expect(result.current.virtualItems[0].index).toBe(0);
    });

    it('should update visible items on scroll', () => {
        const items = createItems(100);
        const { result } = renderHook(() => useVirtualScroll({
            items,
            itemHeight: 50,
            containerHeight: 200,
            overscan: 1,
        }));

        act(() => {
            result.current.setScrollTop(500); // scroll to item 10
        });

        expect(result.current.scrollTop).toBe(500);
        // First visible should be around index 10 (500/50)
        expect(result.current.virtualItems[0].index).toBeGreaterThanOrEqual(9);
    });

    it('should provide correct styles for items', () => {
        const items = createItems(100);
        const { result } = renderHook(() => useVirtualScroll({
            items,
            itemHeight: 50,
            containerHeight: 200,
        }));

        const firstItem = result.current.virtualItems[0];
        expect(firstItem.style.position).toBe('absolute');
        expect(firstItem.style.top).toBe(0);
        expect(firstItem.style.height).toBe(50);
    });

    it('should handle empty items', () => {
        const { result } = renderHook(() => useVirtualScroll({
            items: [],
            itemHeight: 50,
            containerHeight: 200,
        }));

        expect(result.current.virtualItems).toHaveLength(0);
        expect(result.current.totalHeight).toBe(0);
    });

    it('should handle items shorter than container', () => {
        const items = createItems(3);
        const { result } = renderHook(() => useVirtualScroll({
            items,
            itemHeight: 50,
            containerHeight: 500, // larger than total items
        }));

        expect(result.current.virtualItems.length).toBe(3);
        expect(result.current.totalHeight).toBe(150);
    });

    it('should provide container props', () => {
        const items = createItems(100);
        const { result } = renderHook(() => useVirtualScroll({
            items,
            itemHeight: 50,
            containerHeight: 200,
        }));

        expect(result.current.containerProps.style.overflow).toBe('auto');
        expect(result.current.containerProps.style.height).toBe(200);
        expect(typeof result.current.containerProps.onScroll).toBe('function');
    });

    it('should handle scroll to end', () => {
        const items = createItems(100);
        const { result } = renderHook(() => useVirtualScroll({
            items,
            itemHeight: 50,
            containerHeight: 200,
        }));

        act(() => {
            result.current.setScrollTop(4800); // near end
        });

        const lastVirtualItem = result.current.virtualItems[result.current.virtualItems.length - 1];
        expect(lastVirtualItem.index).toBe(99);
    });

    it('should update when items change', () => {
        const { result, rerender } = renderHook(
            ({ items }) => useVirtualScroll({
                items,
                itemHeight: 50,
                containerHeight: 200,
            }),
            { initialProps: { items: createItems(50) } }
        );

        expect(result.current.totalHeight).toBe(2500);

        rerender({ items: createItems(100) });

        expect(result.current.totalHeight).toBe(5000);
    });
});
