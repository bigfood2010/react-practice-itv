import { describe, it, expect } from 'vitest';
import { capitalizeWords } from './capitalizeWords';

describe('capitalizeWords', () => {
    it('should capitalize simple words', () => {
        expect(capitalizeWords('hello world')).toBe('Hello World');
    });

    it('should handle single word', () => {
        expect(capitalizeWords('hello')).toBe('Hello');
    });

    it('should handle empty string', () => {
        expect(capitalizeWords('')).toBe('');
    });

    it('should handle already capitalized words', () => {
        expect(capitalizeWords('Hello World')).toBe('Hello World');
    });

    it('should handle all caps', () => {
        expect(capitalizeWords('HELLO WORLD')).toBe('HELLO WORLD');
    });

    it('should handle multiple spaces', () => {
        expect(capitalizeWords('hello  world')).toBe('Hello  World');
    });

    it('should handle mixed case', () => {
        expect(capitalizeWords('hELLO wORLD')).toBe('HELLO WORLD');
    });

    it('should handle numbers in words', () => {
        expect(capitalizeWords('hello123 world456')).toBe('Hello123 World456');
    });

    it('should handle leading/trailing spaces', () => {
        expect(capitalizeWords(' hello world ')).toBe(' Hello World ');
    });

    it('should handle sentence', () => {
        expect(capitalizeWords('the quick brown fox')).toBe('The Quick Brown Fox');
    });

    it('should handle tabs and newlines', () => {
        expect(capitalizeWords('hello\tworld\nfoo')).toBe('Hello\tWorld\nFoo');
    });
});
