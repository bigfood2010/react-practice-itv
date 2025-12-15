import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { useFetch } from './useFetch';

describe('useFetch', () => {
    const mockFetch = vi.fn();

    beforeEach(() => {
        vi.stubGlobal('fetch', mockFetch);
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('should start with loading true and no data', async () => {
        mockFetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve({ message: 'hello' }),
        });

        const { result } = renderHook(() => useFetch('/api/test'));

        expect(result.current.loading).toBe(true);
        expect(result.current.data).toBe(null);
        expect(result.current.error).toBe(null);
    });

    it('should fetch data successfully', async () => {
        const mockData = { id: 1, name: 'Test' };
        mockFetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve(mockData),
        });

        const { result } = renderHook(() => useFetch('/api/test'));

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        expect(result.current.data).toEqual(mockData);
        expect(result.current.error).toBe(null);
    });

    it('should handle fetch error', async () => {
        mockFetch.mockRejectedValueOnce(new Error('Network error'));

        const { result } = renderHook(() => useFetch('/api/test'));

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        expect(result.current.data).toBe(null);
        expect(result.current.error).toBeInstanceOf(Error);
        expect(result.current.error?.message).toBe('Network error');
    });

    it('should handle non-ok response', async () => {
        mockFetch.mockResolvedValueOnce({
            ok: false,
            status: 404,
            statusText: 'Not Found',
        });

        const { result } = renderHook(() => useFetch('/api/test'));

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        expect(result.current.error).toBeInstanceOf(Error);
    });

    it('should refetch data when refetch is called', async () => {
        const mockData1 = { id: 1, value: 'first' };
        const mockData2 = { id: 2, value: 'second' };

        mockFetch
            .mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve(mockData1),
            })
            .mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve(mockData2),
            });

        const { result } = renderHook(() => useFetch('/api/test'));

        await waitFor(() => {
            expect(result.current.data).toEqual(mockData1);
        });

        act(() => {
            result.current.refetch();
        });

        await waitFor(() => {
            expect(result.current.data).toEqual(mockData2);
        });

        expect(mockFetch).toHaveBeenCalledTimes(2);
    });

    it('should refetch when URL changes', async () => {
        mockFetch
            .mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve({ url: 'first' }),
            })
            .mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve({ url: 'second' }),
            });

        const { result, rerender } = renderHook(
            ({ url }) => useFetch(url),
            { initialProps: { url: '/api/first' } }
        );

        await waitFor(() => {
            expect(result.current.data).toEqual({ url: 'first' });
        });

        rerender({ url: '/api/second' });

        await waitFor(() => {
            expect(result.current.data).toEqual({ url: 'second' });
        });
    });
});
