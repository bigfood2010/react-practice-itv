import { describe, it, expect } from 'vitest';
import { deepClone } from './deepClone';

describe('deepClone', () => {
    it('should clone primitive values', () => {
        expect(deepClone(42)).toBe(42);
        expect(deepClone('hello')).toBe('hello');
        expect(deepClone(true)).toBe(true);
        expect(deepClone(null)).toBe(null);
        expect(deepClone(undefined)).toBe(undefined);
    });

    it('should clone simple objects', () => {
        const obj = { a: 1, b: 2 };
        const clone = deepClone(obj);

        expect(clone).toEqual(obj);
        expect(clone).not.toBe(obj);
    });

    it('should clone nested objects', () => {
        const obj = { a: { b: { c: 1 } } };
        const clone = deepClone(obj);

        expect(clone).toEqual(obj);
        expect(clone.a).not.toBe(obj.a);
        expect(clone.a.b).not.toBe(obj.a.b);
    });

    it('should clone arrays', () => {
        const arr = [1, 2, [3, 4]];
        const clone = deepClone(arr);

        expect(clone).toEqual(arr);
        expect(clone).not.toBe(arr);
        expect(clone[2]).not.toBe(arr[2]);
    });

    it('should clone Date objects', () => {
        const date = new Date('2024-01-01');
        const clone = deepClone(date);

        expect(clone).toEqual(date);
        expect(clone).not.toBe(date);
        expect(clone.getTime()).toBe(date.getTime());
    });

    it('should clone RegExp objects', () => {
        const regex = /test/gi;
        const clone = deepClone(regex);

        expect(clone).not.toBe(regex);
        expect(clone.source).toBe(regex.source);
        expect(clone.flags).toBe(regex.flags);
    });

    it('should handle circular references', () => {
        const obj: any = { a: 1 };
        obj.self = obj;

        const clone = deepClone(obj);

        expect(clone.a).toBe(1);
        expect(clone.self).toBe(clone);
        expect(clone).not.toBe(obj);
    });

    it('should handle complex circular references', () => {
        const obj1: any = { name: 'obj1' };
        const obj2: any = { name: 'obj2' };
        obj1.ref = obj2;
        obj2.ref = obj1;

        const clone = deepClone(obj1);

        expect(clone.ref.name).toBe('obj2');
        expect(clone.ref.ref.name).toBe('obj1');
        expect(clone.ref.ref).toBe(clone);
    });

    it('should clone Map objects', () => {
        const map = new Map<string, number>();
        map.set('a', 1);
        map.set('b', 2);

        const clone = deepClone(map);

        expect(clone).not.toBe(map);
        expect(clone.get('a')).toBe(1);
        expect(clone.get('b')).toBe(2);
    });

    it('should clone Set objects', () => {
        const set = new Set([1, 2, 3]);

        const clone = deepClone(set);

        expect(clone).not.toBe(set);
        expect(clone.has(1)).toBe(true);
        expect(clone.has(2)).toBe(true);
        expect(clone.has(3)).toBe(true);
    });

    it('should handle mixed nested structures', () => {
        const obj = {
            array: [1, { a: 2 }],
            nested: { b: [3, 4] },
            date: new Date('2024-01-01'),
        };

        const clone = deepClone(obj);

        expect(clone).toEqual(obj);
        expect(clone.array).not.toBe(obj.array);
        expect(clone.nested).not.toBe(obj.nested);
        expect(clone.date).not.toBe(obj.date);
    });
});
