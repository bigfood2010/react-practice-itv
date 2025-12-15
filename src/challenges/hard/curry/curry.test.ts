import { describe, it, expect } from 'vitest';
import { curry } from './curry';

describe('curry', () => {
    it('should curry a function with two arguments', () => {
        const add = (a: number, b: number) => a + b;
        const curriedAdd = curry(add);

        expect(curriedAdd(1)(2)).toBe(3);
        expect(curriedAdd(1, 2)).toBe(3);
    });

    it('should curry a function with three arguments', () => {
        const add = (a: number, b: number, c: number) => a + b + c;
        const curriedAdd = curry(add);

        expect(curriedAdd(1)(2)(3)).toBe(6);
        expect(curriedAdd(1, 2)(3)).toBe(6);
        expect(curriedAdd(1)(2, 3)).toBe(6);
        expect(curriedAdd(1, 2, 3)).toBe(6);
    });

    it('should handle functions with one argument', () => {
        const double = (x: number) => x * 2;
        const curriedDouble = curry(double);

        expect(curriedDouble(5)).toBe(10);
    });

    it('should handle functions with no arguments', () => {
        const getNumber = () => 42;
        const curriedGetNumber = curry(getNumber);

        expect(curriedGetNumber()).toBe(42);
    });

    it('should work with string concatenation', () => {
        const concat = (a: string, b: string, c: string) => a + b + c;
        const curriedConcat = curry(concat);

        expect(curriedConcat('a')('b')('c')).toBe('abc');
        expect(curriedConcat('a', 'b', 'c')).toBe('abc');
    });

    it('should preserve this context', () => {
        const obj = {
            multiplier: 2,
            multiply: curry(function (this: { multiplier: number }, a: number, b: number) {
                return (a + b) * this.multiplier;
            }),
        };

        expect(obj.multiply(3)(4)).toBe(14);
    });

    it('should work with four arguments', () => {
        const func = (a: number, b: number, c: number, d: number) => a + b + c + d;
        const curried = curry(func);

        expect(curried(1)(2)(3)(4)).toBe(10);
        expect(curried(1, 2)(3, 4)).toBe(10);
        expect(curried(1, 2, 3)(4)).toBe(10);
        expect(curried(1)(2, 3, 4)).toBe(10);
    });

    it('should allow reusing partially applied functions', () => {
        const add = (a: number, b: number, c: number) => a + b + c;
        const curriedAdd = curry(add);

        const add5 = curriedAdd(5);
        expect(add5(3)(2)).toBe(10);
        expect(add5(10)(20)).toBe(35);

        const add5And3 = add5(3);
        expect(add5And3(1)).toBe(9);
        expect(add5And3(10)).toBe(18);
    });
});
