import { describe, it, expect } from 'vitest';
import { compose, pipe } from './compose';

describe('compose', () => {
    it('should compose two functions right-to-left', () => {
        const add1 = (x: number) => x + 1;
        const double = (x: number) => x * 2;

        const composed = compose(add1, double);

        expect(composed(5)).toBe(11); // (5 * 2) + 1
    });

    it('should compose three functions right-to-left', () => {
        const add1 = (x: number) => x + 1;
        const double = (x: number) => x * 2;
        const square = (x: number) => x * x;

        const composed = compose(add1, double, square);

        expect(composed(3)).toBe(19); // ((3 * 3) * 2) + 1
    });

    it('should work with single function', () => {
        const add1 = (x: number) => x + 1;
        const composed = compose(add1);

        expect(composed(5)).toBe(6);
    });

    it('should return identity for no functions', () => {
        const composed = compose<number>();

        expect(composed(5)).toBe(5);
    });

    it('should work with string functions', () => {
        const trim = (s: string) => s.trim();
        const toUpper = (s: string) => s.toUpperCase();

        const composed = compose(toUpper, trim);

        expect(composed('  hello  ')).toBe('HELLO');
    });

    it('should handle many functions', () => {
        const funcs = [
            (x: number) => x + 1,
            (x: number) => x + 2,
            (x: number) => x + 3,
            (x: number) => x + 4,
        ];

        const composed = compose(...funcs);

        expect(composed(0)).toBe(10);
    });
});

describe('pipe', () => {
    it('should pipe two functions left-to-right', () => {
        const add1 = (x: number) => x + 1;
        const double = (x: number) => x * 2;

        const piped = pipe(add1, double);

        expect(piped(5)).toBe(12); // (5 + 1) * 2
    });

    it('should pipe three functions left-to-right', () => {
        const add1 = (x: number) => x + 1;
        const double = (x: number) => x * 2;
        const square = (x: number) => x * x;

        const piped = pipe(add1, double, square);

        expect(piped(3)).toBe(64); // ((3 + 1) * 2) ^ 2
    });

    it('should work with single function', () => {
        const add1 = (x: number) => x + 1;
        const piped = pipe(add1);

        expect(piped(5)).toBe(6);
    });

    it('should return identity for no functions', () => {
        const piped = pipe<number>();

        expect(piped(5)).toBe(5);
    });

    it('should handle chained transformations', () => {
        const process = pipe(
            (s: string) => s.trim(),
            (s: string) => s.toLowerCase(),
            (s: string) => s.replace(/\s+/g, '-')
        );

        expect(process('  Hello World  ')).toBe('hello-world');
    });
});
